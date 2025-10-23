import { useEffect, useState } from 'react';
import Layout from '@/components/layout/Layout';
import {
  HistoryPanel,
  PodborHeader,
  SelectionFilters,
  SelectedPath,
  SelectionInfo,
  ResultsSection,
  FeedbackSection,
} from '@/components/podbor';
import { generateMachines } from '@/data/machinesData';
import styles from './Podbor.module.scss';

export default function PodborPage() {
  const [machines, setMachines] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [selection, setSelection] = useState({});

  // Генерация станков при загрузке страницы
  useEffect(() => {
    const generated = generateMachines();
    setMachines(generated);
    setFiltered(generated);
  }, []);

  // Фильтрация станков по выбору
  const handleFilterChange = (filters) => {
    setSelection(filters);

    const filteredList = machines.filter(
      (m) =>
        (!filters.controlType || m.controlType === filters.controlType) &&
        (!filters.mainGroup || m.mainGroup === filters.mainGroup) &&
        (!filters.machineType || m.machineType === filters.machineType) &&
        (!filters.accuracy || m.accuracy === filters.accuracy)
    );

    setFiltered(filteredList);
  };

  // Сброс фильтров
  const handleReset = () => {
    setSelection({});
    setFiltered(machines);
  };

  return (
    <Layout>
      <div className={styles.container}>
        <PodborHeader />
        <HistoryPanel />

        <SelectionFilters
          machines={machines}
          onFilterChange={handleFilterChange}
          onReset={handleReset}
        />

        <SelectedPath selection={selection} />
        <SelectionInfo total={machines.length} filtered={filtered.length} />
        <ResultsSection machines={filtered} />
        <FeedbackSection />
      </div>
    </Layout>
  );
}
