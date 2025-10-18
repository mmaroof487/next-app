import books from "../../db";
export async function DELETE(request: Request, { params }: { params: { id: string } }) {
	const { id } = await params;
	const bookIndex = books.findIndex((b) => b.id === parseInt(id));
	if (bookIndex === -1) {
		return Response.json({ message: "Book not found" }, { status: 404 });
	}
	books.splice(bookIndex, 1);
	console.log(books);
	return Response.json({ message: "Book deleted successfully" });
}
