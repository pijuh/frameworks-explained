import Card from "../Card.jsx";
import Menu from "../Menu.jsx";

export default function MenuPage() {
  return (
    <Card title="Menu">
      <Menu url="/menu.json" />
    </Card>
  );
}
