import css from "./ErrorMessage.module.css";

export default function ErrorMessage() {
  return (
    <p className={css.text}>Could not load the notes, please try again...</p>
  );
}
