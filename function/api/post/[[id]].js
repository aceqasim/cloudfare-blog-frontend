import posts from "./data";

export default function handler(request) {
    const id = request.params.id;
    if (!id) {
        return new Response("Invalid ID", { status: 400 });
    }
    const post = posts.find((post) => post.id === Number(id));
    if (!post) {
        return new Response("Post not found", { status: 404 });
    }
    return Response.json(post);
}
