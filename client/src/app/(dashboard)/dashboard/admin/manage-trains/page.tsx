import { TrainManagement } from "@/components/dashboard/train-management";

/** Admin Train Management — URL: /dashboard/admin/manage-trains */
const AdminManageTrains = () => {
  return <TrainManagement expectedRole="admin" />;
};

export default AdminManageTrains;
