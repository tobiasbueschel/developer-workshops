import { readWorkshopMarkdown, listWorkshopIds } from "@/lib/workshops";
import PresentationViewer from "@/components/presentation/PresentationViewer";

type PageProps = { params: Promise<{ id: string }> };

export async function generateStaticParams() {
  const workshopIds = await listWorkshopIds();
  return workshopIds.map((id) => ({ id }));
}

export async function generateMetadata({ params }: PageProps) {
  const { id } = await params;
  const data = await readWorkshopMarkdown(id);
  return {
    title: data?.title ?? id,
    description: data?.description,
  };
}

export default async function WorkshopPage({ params }: PageProps) {
  const { id } = await params;
  const workshopData = await readWorkshopMarkdown(id);

  if (!workshopData) {
    return (
      <div className="min-h-screen w-full flex items-center justify-center bg-background">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-2">Workshop Not Found</h1>
          <p className="text-muted-foreground">The requested workshop could not be found.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full flex items-stretch bg-background">
      <PresentationViewer workshopData={workshopData} />
    </div>
  );
}
