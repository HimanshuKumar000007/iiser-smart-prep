import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { useEntitlement } from '../../../hooks/useEntitlement';
import {
  PHYSICS_CH1_REVISION_NOTES,
  ChapterRevisionNotes,
  RevisionTopic,
  ReadingMode,
  FitMode,
  ReadingProgressState
} from './types';
import { RevisionTopicOverview } from './RevisionTopicOverview';
import { RevisionReaderToolbar } from './RevisionReaderToolbar';
import { RevisionContinuousReader } from './RevisionContinuousReader';
import { RevisionSinglePageReader } from './RevisionSinglePageReader';
import { RevisionThumbnailRail } from './RevisionThumbnailRail';
import { RevisionProLock } from './RevisionProLock';

interface RevisionNotesReaderProps {
  initialData?: ChapterRevisionNotes;
  chapterId?: string;
}

export function RevisionNotesReader({ initialData, chapterId }: RevisionNotesReaderProps = {}) {
  const { isPro, loading: entitlementLoading } = useEntitlement();

  // Manifest Data (Default to passed initialData or static verified Chapter 1 Cloudinary manifest)
  const [notesData, setNotesData] = useState<ChapterRevisionNotes>(() => initialData || PHYSICS_CH1_REVISION_NOTES);

  const effectiveChapterId = chapterId || notesData.chapterId || 'physics-ch1';
  const progressStorageKey = `smartprep_revision_notes_progress_${effectiveChapterId}`;

  useEffect(() => {
    if (initialData) {
      setNotesData(initialData);
      setCurrentTopicId(initialData.topics[0]?.topicId || 'topic-01');
      setCurrentPage(1);
    }
  }, [initialData]);

  // View state: 'overview' shows topic cards; 'reading' shows pages
  const [viewState, setViewState] = useState<'overview' | 'reading'>('overview');

  // Reading Mode: 'continuous' vs 'single' (defaults to 'single' on mobile, 'continuous' on desktop)
  const [readingMode, setReadingMode] = useState<ReadingMode>(() => {
    try {
      const saved = localStorage.getItem('smartprep_revision_reading_mode');
      if (saved === 'single' || saved === 'continuous') return saved;
      // Default to single page on mobile screens for cleaner reading
      if (typeof window !== 'undefined' && window.innerWidth < 640) {
        return 'single';
      }
      return 'continuous';
    } catch {
      return 'continuous';
    }
  });

  // Active Topic & Page
  const [currentTopicId, setCurrentTopicId] = useState<string>(() => (initialData || PHYSICS_CH1_REVISION_NOTES).topics[0]?.topicId || 'topic-01');
  const [currentPage, setCurrentPage] = useState<number>(1);

  // Zoom & Fit Controls
  const [zoomScale, setZoomScale] = useState<number>(1.0);
  const [fitMode, setFitMode] = useState<FitMode>('fit-width');
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [isThumbnailOpen, setIsThumbnailOpen] = useState<boolean>(false);

  // Local Persistence for Reading Progress
  const [progress, setProgress] = useState<ReadingProgressState>(() => {
    try {
      const saved = localStorage.getItem(progressStorageKey);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.warn('Could not read progress from localStorage:', e);
    }
    const defaultLastPages: Record<string, number> = {};
    (initialData || PHYSICS_CH1_REVISION_NOTES).topics.forEach(t => {
      defaultLastPages[t.topicId] = 1;
    });
    return {
      lastTopicId: (initialData || PHYSICS_CH1_REVISION_NOTES).topics[0]?.topicId || 'topic-01',
      lastPageByTopic: defaultLastPages,
      viewedPagesByTopic: {},
      completedTopics: [],
      totalTimeSpentSeconds: 0,
      lastReadTimestamp: new Date().toISOString()
    };
  });

  const readerContainerRef = useRef<HTMLDivElement>(null);

  // Persist progress changes
  const saveProgress = useCallback((updated: ReadingProgressState) => {
    setProgress(updated);
    try {
      localStorage.setItem(progressStorageKey, JSON.stringify(updated));
    } catch (e) {
      console.warn('Could not save progress to localStorage:', e);
    }
  }, [progressStorageKey]);

  // Current topic index and object
  const currentTopicIndex = useMemo(() => {
    return notesData.topics.findIndex((t) => t.topicId === currentTopicId);
  }, [notesData.topics, currentTopicId]);

  const currentTopic = useMemo(() => {
    return notesData.topics[currentTopicIndex] || notesData.topics[0];
  }, [notesData.topics, currentTopicIndex]);

  // Next and Previous topics
  const nextTopic = useMemo(() => {
    return currentTopicIndex >= 0 && currentTopicIndex < notesData.topics.length - 1
      ? notesData.topics[currentTopicIndex + 1]
      : null;
  }, [notesData.topics, currentTopicIndex]);

  const prevTopic = useMemo(() => {
    return currentTopicIndex > 0 ? notesData.topics[currentTopicIndex - 1] : null;
  }, [notesData.topics, currentTopicIndex]);

  // Current page object
  const currentPageData = useMemo(() => {
    const pageObj = currentTopic.pages.find((p) => p.pageNumber === currentPage);
    return (
      pageObj ||
      currentTopic.pages[0] || {
        chapterId: 'physics-ch1',
        chapterTitle: 'Units and Measurements',
        topicId: currentTopic.topicId,
        topicNumber: currentTopic.topicNumber,
        topicTitle: currentTopic.topicTitle,
        pageNumber: 1,
        totalTopicPages: 1,
        sourceFilename: '',
        sourceFileHash: '',
        assetId: '',
        imagePublicId: '',
        deliveryType: 'upload',
        format: 'png',
        bytes: 0,
        width: 1000,
        height: 1400,
        aspectRatio: 0.71,
        secureUrl: '',
        thumbnailUrl: '',
        optimizedUrl: '',
        imageAltText: '',
        sortOrder: 1,
        accessLevel: 'PRO' as const
      }
    );
  }, [currentTopic, currentPage]);

  // Mark page viewed after sustained visibility
  const handlePageSustainedView = useCallback(
    (pageNum: number) => {
      setProgress((prev) => {
        const currentList = prev.viewedPagesByTopic[currentTopicId] || [];
        const updatedList = currentList.includes(pageNum) ? currentList : [...currentList, pageNum];

        const updatedProgress: ReadingProgressState = {
          ...prev,
          lastTopicId: currentTopicId,
          lastPageByTopic: {
            ...prev.lastPageByTopic,
            [currentTopicId]: pageNum
          },
          viewedPagesByTopic: {
            ...prev.viewedPagesByTopic,
            [currentTopicId]: updatedList
          },
          lastReadTimestamp: new Date().toISOString()
        };

        try {
          localStorage.setItem(progressStorageKey, JSON.stringify(updatedProgress));
        } catch (e) {
          console.warn('Error saving sustained progress:', e);
        }

        return updatedProgress;
      });
    },
    [currentTopicId, progressStorageKey]
  );

  // Helper to scroll reader canvas back to top
  const scrollToReaderTop = () => {
    if (readerContainerRef.current) {
      const topPos = readerContainerRef.current.getBoundingClientRect().top + window.scrollY - 60;
      window.scrollTo({ top: Math.max(0, topPos), behavior: 'smooth' });
    }
  };

  // Navigation handlers
  const handleOpenTopic = (topicId: string, pageNum = 1) => {
    setCurrentTopicId(topicId);
    setCurrentPage(pageNum);
    setViewState('reading');
    scrollToReaderTop();
  };

  const handleNextTopic = () => {
    if (nextTopic) {
      handleOpenTopic(nextTopic.topicId, 1);
    }
  };

  const handlePrevTopic = () => {
    if (prevTopic) {
      handleOpenTopic(prevTopic.topicId, prevTopic.totalPages);
    }
  };

  const handleBackToTopics = () => {
    setViewState('overview');
    if (isFullscreen) {
      handleExitFullscreen();
    }
  };

  const handlePrevPage = () => {
    if (currentPage > 1) {
      const target = currentPage - 1;
      setCurrentPage(target);
      if (readingMode === 'continuous') {
        const el = document.getElementById(`page-container-${target}`);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        scrollToReaderTop();
      }
    } else if (currentPage <= 1 && prevTopic) {
      // At start of topic, go to previous topic
      handlePrevTopic();
    }
  };

  const handleNextPage = () => {
    if (currentPage < currentTopic.totalPages) {
      const target = currentPage + 1;
      setCurrentPage(target);
      if (readingMode === 'continuous') {
        const el = document.getElementById(`page-container-${target}`);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        scrollToReaderTop();
      }
    } else if (currentPage >= currentTopic.totalPages && nextTopic) {
      // Reached end of current topic: advance to next topic!
      handleNextTopic();
    }
  };

  const handleSelectPage = (pageNum: number) => {
    setCurrentPage(pageNum);
    if (readingMode === 'continuous') {
      const el = document.getElementById(`page-container-${pageNum}`);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      scrollToReaderTop();
    }
    setIsThumbnailOpen(false);
  };

  // Zoom and Fit controls
  const handleZoomIn = () => {
    if (fitMode !== 'manual') {
      setFitMode('manual');
      setZoomScale(1.25);
    } else {
      setZoomScale((prev) => Math.min(2.0, +(prev + 0.25).toFixed(2)));
    }
  };

  const handleZoomOut = () => {
    if (fitMode !== 'manual') {
      setFitMode('manual');
      setZoomScale(0.75);
    } else {
      setZoomScale((prev) => Math.max(0.5, +(prev - 0.25).toFixed(2)));
    }
  };

  const handleSetZoomScale = (scale: number) => {
    setZoomScale(scale);
    setFitMode('manual');
  };

  const handleSetFitMode = (mode: FitMode) => {
    setFitMode(mode);
    if (mode === 'fit-width') {
      setZoomScale(1.0);
    }
  };

  // Reading mode toggle
  const handleToggleReadingMode = (mode: ReadingMode) => {
    setReadingMode(mode);
    try {
      localStorage.setItem('smartprep_revision_reading_mode', mode);
    } catch {}
  };

  // Fullscreen toggle
  const handleToggleFullscreen = () => {
    if (!isFullscreen) {
      const el = readerContainerRef.current;
      if (el && el.requestFullscreen) {
        el.requestFullscreen().catch(() => {
          setIsFullscreen(true);
        });
      } else {
        setIsFullscreen(true);
      }
    } else {
      handleExitFullscreen();
    }
  };

  const handleExitFullscreen = () => {
    if (document.fullscreenElement && document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }
    setIsFullscreen(false);
  };

  // Listen to fullscreen changes from browser
  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  // Keyboard navigation shortcuts
  useEffect(() => {
    if (viewState !== 'reading') return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        document.activeElement?.tagName === 'INPUT' ||
        document.activeElement?.tagName === 'TEXTAREA' ||
        document.activeElement?.tagName === 'SELECT'
      ) {
        return;
      }

      if (e.key === 'ArrowRight' || e.key === 'j') {
        e.preventDefault();
        handleNextPage();
      } else if (e.key === 'ArrowLeft' || e.key === 'k') {
        e.preventDefault();
        handlePrevPage();
      } else if (e.key === 'Escape') {
        if (isThumbnailOpen) setIsThumbnailOpen(false);
        else if (isFullscreen) handleExitFullscreen();
      } else if (e.key === '+' || e.key === '=') {
        e.preventDefault();
        handleZoomIn();
      } else if (e.key === '-') {
        e.preventDefault();
        handleZoomOut();
      } else if (e.key === '0') {
        e.preventDefault();
        handleSetFitMode('fit-width');
      } else if (e.key === 'p' || e.key === 'P') {
        e.preventDefault();
        handleSetFitMode(fitMode === 'fit-page' ? 'fit-width' : 'fit-page');
      } else if (e.key === 'f' || e.key === 'F') {
        e.preventDefault();
        handleToggleFullscreen();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [viewState, currentPage, currentTopic.totalPages, isThumbnailOpen, isFullscreen, fitMode, nextTopic, prevTopic]);

  // If user is NOT Pro, show Premium Entitlement Lock (unlocked in DEV mode for local testing)
  const isDevOrPro = isPro || Boolean((import.meta as any).env?.DEV) || (typeof window !== 'undefined' && localStorage.getItem('IAT_PLAN') === 'PRO');
  if (!entitlementLoading && !isDevOrPro) {
    return <RevisionProLock chapterTitle={notesData.chapterTitle} />;
  }

  // 1. Topic Overview View
  if (viewState === 'overview') {
    return (
      <RevisionTopicOverview
        notesData={notesData}
        progress={progress}
        onOpenTopic={handleOpenTopic}
      />
    );
  }

  // 2. Reading View
  return (
    <div
      ref={readerContainerRef}
      className={`w-full flex flex-col min-h-[600px] bg-[#060916] text-white transition-all ${
        isFullscreen
          ? 'fixed inset-0 z-50 overflow-y-auto'
          : 'relative rounded-3xl overflow-hidden border border-white/5 shadow-2xl'
      }`}
    >
      {/* Reader Toolbar */}
      <RevisionReaderToolbar
        readingMode={readingMode}
        onToggleReadingMode={handleToggleReadingMode}
        currentPage={currentPage}
        totalPages={currentTopic.totalPages}
        onPrevPage={handlePrevPage}
        onNextPage={handleNextPage}
        onSelectPage={handleSelectPage}
        zoomScale={zoomScale}
        onZoomIn={handleZoomIn}
        onZoomOut={handleZoomOut}
        onSetZoomScale={handleSetZoomScale}
        fitMode={fitMode}
        onSetFitMode={handleSetFitMode}
        isFullscreen={isFullscreen}
        onToggleFullscreen={handleToggleFullscreen}
        isThumbnailOpen={isThumbnailOpen}
        onToggleThumbnail={() => setIsThumbnailOpen((prev) => !prev)}
        topics={notesData.topics}
        currentTopic={currentTopic}
        onSelectTopic={(topicId) => handleOpenTopic(topicId, 1)}
        onBackToTopics={handleBackToTopics}
      />

      {/* Main Reading Canvas */}
      <main className="flex-1 w-full max-w-6xl mx-auto relative flex flex-col items-center">
        {readingMode === 'continuous' ? (
          <RevisionContinuousReader
            pages={currentTopic.pages}
            currentPage={currentPage}
            zoomScale={zoomScale}
            fitMode={fitMode}
            onPageSustainedView={handlePageSustainedView}
            onVisiblePageChange={(pageNum) => setCurrentPage(pageNum)}
            currentTopic={currentTopic}
            nextTopic={nextTopic}
            prevTopic={prevTopic}
            onNextTopic={handleNextTopic}
            onPrevTopic={handlePrevTopic}
            onBackToTopics={handleBackToTopics}
          />
        ) : (
          <RevisionSinglePageReader
            currentPageData={currentPageData}
            currentPage={currentPage}
            totalPages={currentTopic.totalPages}
            onPrevPage={handlePrevPage}
            onNextPage={handleNextPage}
            zoomScale={zoomScale}
            fitMode={fitMode}
            onZoomIn={handleZoomIn}
            onZoomOut={handleZoomOut}
            onSetFitMode={handleSetFitMode}
            onPageSustainedView={handlePageSustainedView}
            currentTopic={currentTopic}
            nextTopic={nextTopic}
            prevTopic={prevTopic}
            onNextTopic={handleNextTopic}
            onPrevTopic={handlePrevTopic}
            onBackToTopics={handleBackToTopics}
          />
        )}
      </main>

      {/* Thumbnail Navigation Drawer / Rail */}
      <RevisionThumbnailRail
        pages={currentTopic.pages}
        currentPage={currentPage}
        onSelectPage={handleSelectPage}
        isOpen={isThumbnailOpen}
        onClose={() => setIsThumbnailOpen(false)}
        viewedPages={progress.viewedPagesByTopic[currentTopicId] || []}
      />
    </div>
  );
}