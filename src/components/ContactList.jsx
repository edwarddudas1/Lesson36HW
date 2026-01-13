import { useDispatch } from "react-redux";
import { deleteContact } from "../redux/operations";

export default function ContactList({ contacts }) {
  const dispatch = useDispatch();

  return (
    <ul>
      {contacts.map(({ id, name, phone }) => (
        <li key={id}>
          {name}: {phone}
          <button onClick={() => dispatch(deleteContact(id))}>Видалити</button>
        </li>
      ))}
    </ul>
  );
}
