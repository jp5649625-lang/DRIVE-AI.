
export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname.startsWith("/api/")) {
      return new Response(
        JSON.stringify({
          success: false,
          message: "La API de DRIVE AI todavía está en desarrollo."
        }),
        {
          status: 200,
          headers: {
            "Content-Type": "application/json",
            "Access-Control-Allow-Origin": "*"
          }
        }
      );
    }

    try {
      const response = await env.ASSETS.fetch(
        new Request(
          new URL("/index.html", request.url),
          request
        )
      );

      return response;
    } catch (error) {
      return new Response(
        "Error al cargar DRIVE AI: " + error.message,
        { status: 500 }
      );
    }
  }
};
