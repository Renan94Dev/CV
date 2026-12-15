import { savePdf } from "@/lib/puppeteer";

export async function POST(request: Request) {
  const origin = new URL(request.url).origin;
  const pdfFile = await savePdf(origin);

  const response = new Response(new Uint8Array(pdfFile), {
    headers: {
      "Content-disposition": "attachment; filename=perfil.pdf",
      "Content-Type": "application/pdf",
    },
    status: 200,
  });

  return response;
}
