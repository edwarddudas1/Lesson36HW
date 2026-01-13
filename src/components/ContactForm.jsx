import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";

import { addContact } from "../redux/operations";
import { selectContacts } from "../redux/selectors";

export default function ContactForm() {
  const dispatch = useDispatch();
  const contacts = useSelector(selectContacts);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !phone) {
      alert("Заповни всі поля");
      return;
    }

    const exists = contacts.some(
      (contact) => contact.name.toLowerCase() === name.toLowerCase()
    );

    if (exists) {
      alert(`${name} вже є в контактах`);
      return;
    }

    dispatch(addContact({ name, phone }));

    setName("");
    setPhone("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Імʼя:
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </label>

      <label>
        Телефон:
        <input
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />
      </label>

      <button type="submit">Додати контакт</button>
    </form>
  );
}
