import Container from "@ui/shared/Container";

export default function Section({ children }) {
  return (
    <section>
      <Container>
        <div className="p-4 md:p-6">
          {children}
        </div>
      </Container>
    </section>
  );
}
