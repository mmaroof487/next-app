import React from "react";

const Id = ({ params }: { params: { id: string } }) => {
	const { id } = params;
	return <div>{id}</div>;
};

export default Id;
