import PageShell from '@/components/layout/PageShell';
import { Hero, ProgramsPreview, SocialProof, MembershipTease } from '@/components/sections';

export default function Home() {
  return (
    <PageShell>
      <Hero />
      <ProgramsPreview />
      <SocialProof />
      <MembershipTease />
    </PageShell>
  );
}
