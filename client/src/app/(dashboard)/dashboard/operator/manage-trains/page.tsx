import { TrainManagement } from "@/components/dashboard/train-management";

/** Operator Train Management — URL: /dashboard/operator/manage-trains */
const OperatorManageTrains = () => {
  return <TrainManagement expectedRole="operator" />;
};

export default OperatorManageTrains;
