function ContactButton({ email }) {
  function handleClick() {
    alert(`Contacting ${email}`);
  }

  return <button onClick={handleClick}>Contact</button>;
}

export default ContactButton;
