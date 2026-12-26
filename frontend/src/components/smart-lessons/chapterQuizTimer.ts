import { classifyChapterQuizTiming, type TimingReliabilityReport } from '../../types/metrics';

export interface ChapterQuizTimerSnapshot {
  questionTimesSeconds: number[];
  activeTimeSeconds: number;
  elapsedWallClockSeconds: number;
  excludedHiddenSeconds: number;
  excludedPausedSeconds: number;
  excludedBackgroundSeconds: number;
  isPaused: boolean;
  isHidden: boolean;
  currentIndex: number | null;
}

export class ChapterQuizActiveTimer {
  private activeMsByQuestion: number[];
  private currentIndex: number | null = null;
  private activeSegmentStartMs: number | null = null;
  private pausedSegmentStartMs: number | null = null;
  private hiddenSegmentStartMs: number | null = null;
  private excludedHiddenMs = 0;
  private excludedPausedMs = 0;
  private pausedByUser = false;
  private pausedByVisibility = false;
  private wallClockStartMs: number;
  private lastTickMs: number;
  private finalized = false;

  constructor(questionCount: number, nowMs = Date.now(), isInitiallyHidden = false) {
    this.activeMsByQuestion = new Array(Math.max(0, questionCount)).fill(0);
    this.wallClockStartMs = nowMs;
    this.lastTickMs = nowMs;
    this.pausedByVisibility = isInitiallyHidden;
    if (isInitiallyHidden) {
      this.hiddenSegmentStartMs = nowMs;
    }
  }

  private closeActiveSegment(nowMs: number): void {
    if (this.activeSegmentStartMs !== null && this.currentIndex !== null) {
      const delta = Math.max(0, nowMs - this.activeSegmentStartMs);
      this.activeMsByQuestion[this.currentIndex] =
        (this.activeMsByQuestion[this.currentIndex] || 0) + delta;
      this.activeSegmentStartMs = null;
    }
  }

  private maybeOpenActiveSegment(nowMs: number): void {
    if (this.finalized) return;
    if (!this.pausedByUser && !this.pausedByVisibility && this.currentIndex !== null && this.activeSegmentStartMs === null) {
      this.activeSegmentStartMs = nowMs;
    }
  }

  public startQuestion(index: number, nowMs = Date.now()): void {
    if (this.finalized) return;
    this.closeActiveSegment(nowMs);
    this.currentIndex = index;
    if (this.activeMsByQuestion[index] === undefined) {
      this.activeMsByQuestion[index] = 0;
    }
    this.lastTickMs = nowMs;
    this.maybeOpenActiveSegment(nowMs);
  }

  public setVisibility(isHidden: boolean, nowMs = Date.now()): void {
    if (this.finalized || isHidden === this.pausedByVisibility) return;
    if (isHidden) {
      this.closeActiveSegment(nowMs);
      this.pausedByVisibility = true;
      if (this.hiddenSegmentStartMs === null) {
        this.hiddenSegmentStartMs = nowMs;
      }
    } else {
      if (this.hiddenSegmentStartMs !== null) {
        this.excludedHiddenMs += Math.max(0, nowMs - this.hiddenSegmentStartMs);
        this.hiddenSegmentStartMs = null;
      }
      this.pausedByVisibility = false;
      this.lastTickMs = nowMs;
      this.maybeOpenActiveSegment(nowMs);
    }
  }

  public setManualPause(pause: boolean, nowMs = Date.now()): void {
    if (this.finalized || pause === this.pausedByUser) return;
    if (pause) {
      this.closeActiveSegment(nowMs);
      this.pausedByUser = true;
      if (this.pausedSegmentStartMs === null) {
        this.pausedSegmentStartMs = nowMs;
      }
    } else {
      if (this.pausedSegmentStartMs !== null) {
        this.excludedPausedMs += Math.max(0, nowMs - this.pausedSegmentStartMs);
        this.pausedSegmentStartMs = null;
      }
      this.pausedByUser = false;
      this.lastTickMs = nowMs;
      this.maybeOpenActiveSegment(nowMs);
    }
  }

  /**
   * Detects OS sleep or suspended browser tabs where timers stop firing cleanly
   * without an immediate visibilitychange event, attributing the sleep jump to background time.
   */
  public heartbeat(nowMs = Date.now(), suspendThresholdMs = 30_000): void {
    if (this.finalized) return;
    const gap = Math.max(0, nowMs - this.lastTickMs);
    if (
      gap > suspendThresholdMs &&
      !this.pausedByUser &&
      !this.pausedByVisibility &&
      this.activeSegmentStartMs !== null &&
      this.currentIndex !== null
    ) {
      const creditedActive = Math.max(0, Math.min(1000, this.lastTickMs - this.activeSegmentStartMs + 1000));
      const sleepExcluded = Math.max(0, (nowMs - this.activeSegmentStartMs) - creditedActive);
      this.activeMsByQuestion[this.currentIndex] =
        (this.activeMsByQuestion[this.currentIndex] || 0) + creditedActive;
      this.excludedHiddenMs += sleepExcluded;
      this.activeSegmentStartMs = nowMs;
    }
    this.lastTickMs = nowMs;
  }

  public snapshot(nowMs = Date.now()): ChapterQuizTimerSnapshot {
    const tempMs = [...this.activeMsByQuestion];
    if (this.activeSegmentStartMs !== null && this.currentIndex !== null && !this.finalized) {
      tempMs[this.currentIndex] = (tempMs[this.currentIndex] || 0) + Math.max(0, nowMs - this.activeSegmentStartMs);
    }
    const questionTimesSeconds = tempMs.map(ms => Math.max(0, Math.round(ms / 1000)));
    const activeTimeSeconds = questionTimesSeconds.reduce((s, n) => s + n, 0);
    const openHidden = this.hiddenSegmentStartMs !== null ? Math.max(0, nowMs - this.hiddenSegmentStartMs) : 0;
    const openPaused = this.pausedSegmentStartMs !== null ? Math.max(0, nowMs - this.pausedSegmentStartMs) : 0;
    const excludedHiddenSeconds = Math.round((this.excludedHiddenMs + openHidden) / 1000);
    const excludedPausedSeconds = Math.round((this.excludedPausedMs + openPaused) / 1000);
    const elapsedWallClockSeconds = Math.max(activeTimeSeconds, Math.round((nowMs - this.wallClockStartMs) / 1000));
    return {
      questionTimesSeconds,
      activeTimeSeconds,
      elapsedWallClockSeconds,
      excludedHiddenSeconds,
      excludedPausedSeconds,
      excludedBackgroundSeconds: Math.max(0, excludedHiddenSeconds + excludedPausedSeconds),
      isPaused: this.pausedByUser,
      isHidden: this.pausedByVisibility,
      currentIndex: this.currentIndex,
    };
  }

  public restoreQuestionTimes(questionTimesSeconds: number[], currentIndex: number, nowMs = Date.now()): void {
    if (this.finalized) return;
    if (Array.isArray(questionTimesSeconds)) {
      for (let i = 0; i < Math.min(questionTimesSeconds.length, this.activeMsByQuestion.length); i += 1) {
        const sec = Number(questionTimesSeconds[i]);
        if (Number.isFinite(sec) && sec >= 0) {
          this.activeMsByQuestion[i] = Math.round(sec * 1000);
        }
      }
    }
    this.startQuestion(Math.max(0, currentIndex), nowMs);
  }

  public finalize(nowMs = Date.now(), totalEstimatedSeconds = 0): {
    snapshot: ChapterQuizTimerSnapshot;
    reliabilityReport: TimingReliabilityReport;
  } {
    if (!this.finalized) {
      this.closeActiveSegment(nowMs);
      if (this.hiddenSegmentStartMs !== null) {
        this.excludedHiddenMs += Math.max(0, nowMs - this.hiddenSegmentStartMs);
        this.hiddenSegmentStartMs = null;
      }
      if (this.pausedSegmentStartMs !== null) {
        this.excludedPausedMs += Math.max(0, nowMs - this.pausedSegmentStartMs);
        this.pausedSegmentStartMs = null;
      }
      this.finalized = true;
    }
    const snap = this.snapshot(nowMs);
    const reliabilityReport = classifyChapterQuizTiming({
      activeTimeSeconds: snap.activeTimeSeconds,
      elapsedWallClockSeconds: snap.elapsedWallClockSeconds,
      pausedSeconds: snap.excludedPausedSeconds,
      hiddenBackgroundSeconds: snap.excludedHiddenSeconds,
      hasExplicitActiveTiming: true,
      totalEstimatedSeconds,
    });
    return { snapshot: snap, reliabilityReport };
  }
}
