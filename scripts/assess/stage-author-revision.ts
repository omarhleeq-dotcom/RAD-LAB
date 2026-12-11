import type { BridgeConnection } from '../../src/features/assess/server-authoring-bridge-postgres';
import { postgresAuthoringBridgeV2 } from '../../src/features/assess/server-authoring-bridge-v2-postgres';
import { authoringBridgeV2 } from '../../src/features/assess/server-authoring-bridge-v2';
import { localPartCatalog } from '../../src/features/authoring-review/catalog';

export async function stageCandidate(connect: () => Promise<BridgeConnection>, author: string, draft: string, revision: number) {
  // Only discover the group for a draft owned by the authenticated author.
  // The bridge locks and checks the group, author and current revision again.
  const lookup = await connect();
  let group: string;
  try {
    const { rows } = await lookup.query<{ group_id: string }>(
      'select group_id from assess.authoring_drafts where id = $1 and writer_id = $2',
      [draft, author]
    );
    if (!rows[0]) throw Error('draft_not_owned');
    group = rows[0].group_id;
  } finally {
    await lookup.end();
  }

  const port = postgresAuthoringBridgeV2(connect, author, group);
  return (await authoringBridgeV2(port, localPartCatalog()).stage(draft, revision)).candidate;
}
