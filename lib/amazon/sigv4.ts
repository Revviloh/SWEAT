import crypto from "crypto";

function hmac(key: Buffer | string, data: string) {
  return crypto.createHmac("sha256", key).update(data, "utf8").digest();
}
function sha256Hex(data: string) {
  return crypto.createHash("sha256").update(data, "utf8").digest("hex");
}
function toAmzDate(d = new Date()) {
  const yyyy = d.getUTCFullYear();
  const mm = String(d.getUTCMonth() + 1).padStart(2, "0");
  const dd = String(d.getUTCDate()).padStart(2, "0");
  const HH = String(d.getUTCHours()).padStart(2, "0");
  const MM = String(d.getUTCMinutes()).padStart(2, "0");
  const SS = String(d.getUTCSeconds()).padStart(2, "0");
  return { amzDate: `${yyyy}${mm}${dd}T${HH}${MM}${SS}Z`, dateStamp: `${yyyy}${mm}${dd}` };
}

export function signPaapiRequest(opts: {
  accessKeyId: string;
  secretAccessKey: string;
  region: string;
  host: string;
  method: "POST";
  path: string;
  target: string;
  body: string;
}) {
  const { amzDate, dateStamp } = toAmzDate();
  const service = "ProductAdvertisingAPI";

  const headers: Record<string, string> = {
    host: opts.host,
    "content-type": "application/json; charset=utf-8",
    "content-encoding": "amz-1.0",
    "x-amz-date": amzDate,
    "x-amz-target": opts.target
  };

  const sortedKeys = Object.keys(headers).sort();
  const canonicalHeaders = sortedKeys.map((k) => `${k}:${headers[k].trim()}
`).join("");
  const signedHeaders = sortedKeys.join(";");
  const payloadHash = sha256Hex(opts.body);

  const canonicalRequest = [opts.method, opts.path, "", canonicalHeaders, signedHeaders, payloadHash].join("
");

  const algorithm = "AWS4-HMAC-SHA256";
  const credentialScope = `${dateStamp}/${opts.region}/${service}/aws4_request`;
  const stringToSign = [algorithm, amzDate, credentialScope, sha256Hex(canonicalRequest)].join("
");

  const kDate = hmac(`AWS4${opts.secretAccessKey}`, dateStamp);
  const kRegion = hmac(kDate, opts.region);
  const kService = hmac(kRegion, service);
  const kSigning = hmac(kService, "aws4_request");

  const signature = crypto.createHmac("sha256", kSigning).update(stringToSign, "utf8").digest("hex");
  const authorization = `${algorithm} Credential=${opts.accessKeyId}/${credentialScope}, SignedHeaders=${signedHeaders}, Signature=${signature}`;

  return { headers: { ...headers, Authorization: authorization } };
}
