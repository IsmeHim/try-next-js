export async function GET(req) {
    return new Response(JSON.stringify({ message: "Hello, World! this is from backend" }), {
        headers: { 'Content-Type': 'application/json' },
    });
}