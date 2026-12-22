import Today from '@/components/Today';
import Calendar from '@/components/Calendar';
import Analytics from '@/components/Analytics';
import Settings from '@/components/Settings';
import Navigation from '@/components/Navigation';
import Alerts from '@/components/Alerts';
import TaskSheet from '@/components/TaskSheet';
import TaskDetails from '@/components/TaskDetails';
import SleepSheet from '@/components/SleepSheet';
import CounterSheet from '@/components/CounterSheet';
import CustomiseSheet from '@/components/CustomiseSheet';
import BackupSheet from '@/components/BackupSheet';
import ConfirmDialog from '@/components/ConfirmDialog';
import Start from '@/components/Start';

export default function Page() {
  return (
    <>
      <main>
        <Today />
        <Calendar />
        <Analytics />
        <Settings />
      </main>
      <Navigation />
      <Alerts />
      <TaskSheet />
      <TaskDetails />
      <SleepSheet />
      <CounterSheet />
      <CustomiseSheet />
      <BackupSheet />
      <ConfirmDialog />
      <Start />
    </>
  );
}
