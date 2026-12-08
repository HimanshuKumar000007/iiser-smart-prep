import React from 'react';
import { PeriodicTableWidget } from '../../PeriodicTableWidget';

export const ModernPeriodicTableLab: React.FC = () => {
  return (
    <PeriodicTableWidget
      initialSelectedZ={17}
      initialHeatmap="category"
      initialFilter="all"
      allowHeatmapSwitch
      allowCategoryFilter
      title="Interactive Lab 02 · Modern 118-Element Periodic Table"
      subtitle="Search by name, symbol, or atomic number; filter families and blocks; and overlay covalent radii, ionization enthalpy, signed electron gain enthalpy, or Pauling electronegativity."
    />
  );
};
