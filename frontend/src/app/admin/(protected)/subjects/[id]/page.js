import AdminSubjectDetailClient from "@/components/admin/AdminSubjectDetailClient";


export const metadata = {
  title: "Subject Detail",
};

export default async function AdminSubjectDetailPage({ params }) {
  const { id } = await params;
  return <AdminSubjectDetailClient subjectId={id} />;
}
