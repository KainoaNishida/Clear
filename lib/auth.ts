export function isAuthorizedSecret(
  request: Request,
  expectedSecret: string | undefined,
  formSecret?: string | null
): boolean {
  if (!expectedSecret) {
    return false;
  }

  const authorization = request.headers.get("authorization");
  const bearer = authorization?.match(/^Bearer\s+(.+)$/i)?.[1];
  const headerSecret =
    request.headers.get("x-cron-secret") ?? request.headers.get("x-review-token");

  return [bearer, headerSecret, formSecret].some(
    (secret) => secret === expectedSecret
  );
}

