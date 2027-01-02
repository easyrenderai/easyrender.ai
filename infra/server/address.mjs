// The change that moves easyrender.ai between our own server and Vercel, for
// `aws route53 change-resource-record-sets --change-batch file://change.json`. It only prints.
//
//   node address.mjs server <xxxx.cloudfront.net>
//   node address.mjs vercel
import { pathToFileURL } from 'node:url';

// The records as they were on Vercel (read on 2 January 2027).
const VERCEL = { apex: '216.150.1.1', www: 'a3fb514fb5892717.vercel-dns-016.com' };
// The fixed hosted zone of every CloudFront distribution.
const CLOUDFRONT_ZONE = 'Z2FDTNDATAQYW2';
const TTL = 300;

export function addressChange(target, distribution) {
  const isServer = target === 'server';
  if (!isServer && target !== 'vercel') throw new Error('The target is server or vercel');
  if (isServer && !/^[a-z0-9]+\.cloudfront\.net$/.test(distribution ?? ''))
    throw new Error('The server needs the domain of its CloudFront distribution');
  const apex = { Name: 'easyrender.ai', Type: 'A' };
  const www = { Name: 'www.easyrender.ai', Type: 'CNAME', TTL };
  const records = isServer
    ? [
        {
          ...apex,
          AliasTarget: {
            HostedZoneId: CLOUDFRONT_ZONE,
            DNSName: distribution,
            EvaluateTargetHealth: false,
          },
        },
        { ...www, ResourceRecords: [{ Value: distribution }] },
      ]
    : [
        { ...apex, TTL, ResourceRecords: [{ Value: VERCEL.apex }] },
        { ...www, ResourceRecords: [{ Value: VERCEL.www }] },
      ];
  return {
    Changes: records.map((record) => ({ Action: 'UPSERT', ResourceRecordSet: record })),
  };
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href)
  process.stdout.write(`${JSON.stringify(addressChange(...process.argv.slice(2)), null, 2)}\n`);
