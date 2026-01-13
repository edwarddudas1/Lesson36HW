import { useDispatch, useSelector } from "react-redux";
import { setFilter } from "../redux/filter";
import { selectFilter } from "../redux/selectors";

export default function Filter() {
  const dispatch = useDispatch();
  const filter = useSelector(selectFilter);

  return (
    <label>
      Знайти контакт:
      <input
        type="text"
        value={filter}
        onChange={(e) => dispatch(setFilter(e.target.value))}
      />
    </label>
  );
}
