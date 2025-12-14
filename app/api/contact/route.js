export async function POST(req) {
    const data = await req.json();
    console.log(data);

    return Response.json({
        success : true,
        received: data,
    })
}