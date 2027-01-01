const EmployeeTableHeader = () => {
  return (
    <thead>
      <tr className="bg-(--table-header-bg)">
        <th scope="col" className="text-left py-5 pl-6">Profile</th>
        <th scope="col" className="text-center">Status</th>
        <th scope="col" className="text-center">Role</th>
        <th scope="col" className="text-center">Department</th>
        <th scope="col" className="text-center">Join Date</th>
        <th scope="col" className="text-center">Action</th>
      </tr>
    </thead>
  );
};

export default EmployeeTableHeader;
