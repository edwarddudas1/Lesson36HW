import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import { fetchContacts } from "./redux/operations";
import {
  selectFilteredContacts,
  selectLoading,
  selectError,
} from "./redux/selectors";

import ContactForm from "./components/ContactForm";
import Filter from "./components/Filter";
import ContactList from "./components/ContactList";

export default function App() {
  const dispatch = useDispatch();

  const contacts = useSelector(selectFilteredContacts);
  const isLoading = useSelector(selectLoading);
  const error = useSelector(selectError);

  useEffect(() => {
    dispatch(fetchContacts());
  }, [dispatch]);

  return (
    <div>
      <h1>Книга контактів</h1>

      <ContactForm />
      <Filter />

      {isLoading && <p>Loading...</p>}
      {error && <p>{error}</p>}

      <ContactList contacts={contacts} />
    </div>
  );
}
