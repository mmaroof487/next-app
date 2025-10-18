async function Dashboard() {
	const data = await fetch("http://localhost:3000/api/books");
	const album = data.json();
	console.log(album);
	return <div> Dashboard: </div>;
}

export default Dashboard;
