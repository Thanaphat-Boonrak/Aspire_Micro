import Link from "next/link";
import { Card, Chip } from "@heroui/react";

type Tag = {
  slug: string;
  description: string;
};

type Props = {
  tag: Tag;
};

export default function TagCard({ tag }: Props) {
  return (
    <Link href={`/questions?tag=${tag.slug}`} className="block group">
      <Card className="transition-colors group-hover:bg-default/60">
        <Card.Header>
          <Chip variant="secondary">{tag.slug}</Chip>
        </Card.Header>
        <Card.Content>
          <p className="line-clamp-3">{tag.description}</p>
        </Card.Content>
        <Card.Footer>42 questions</Card.Footer>
      </Card>
    </Link>
  );
}
