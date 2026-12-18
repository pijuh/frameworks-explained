// Common mistake: a value with no onChange. React warns, and the box ignores typing.
export default function UncontrolledField() {
  return <input value="Wanjiku" placeholder="Customer name" />;
}
