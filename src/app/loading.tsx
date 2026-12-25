import { Container } from "@/components/layout/container";
import { LoadingState } from "@/components/shared/loading-state";

export default function Loading() {
  return (
    <Container className="py-20">
      <LoadingState rows={5} />
    </Container>
  );
}
