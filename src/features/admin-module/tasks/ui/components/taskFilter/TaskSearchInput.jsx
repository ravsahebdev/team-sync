import SearchInput from "../../../../../../shared/ui/components/SearchInput";

const TaskSearchInput = ({ search, setSearch }) => {
  return (
    <SearchInput
      Inputplaceholder="Search by task..."
      searchValue={search}
      onChangeHandler={setSearch}
    />
  );
};

export default TaskSearchInput;
