import { Btn, Container } from "@/components/ui";

export default function NotFound() {
  return (
    <Container className="grid min-h-[70vh] place-items-center pt-32">
      <div className="max-w-md text-center">
        <p className="font-display text-8xl font-extrabold gradient-text">404</p>
        <h1 className="mt-2 text-2xl font-extrabold">We couldn't find that page</h1>
        <p className="mt-2 text-muted">Let's get you back to verified hostels.</p>
        <div className="mt-6 flex justify-center gap-3"><Btn href="/">Home</Btn><Btn variant="outline" href="/hostels">Browse hostels</Btn></div>
      </div>
    </Container>
  );
}
