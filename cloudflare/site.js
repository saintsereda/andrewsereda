// Static site. The script only sends http and www to the canonical https://andrewsereda.com.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const www = url.hostname === "www.andrewsereda.com";
    if (www || url.protocol === "http:") {
      url.protocol = "https:";
      if (www) url.hostname = "andrewsereda.com";
      return Response.redirect(url.toString(), 301);
    }
    return env.ASSETS.fetch(request);
  },
};
