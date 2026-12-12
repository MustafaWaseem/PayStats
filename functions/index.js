const {onDocumentWritten} = require('firebase-functions/v2/firestore');
const admin = require('firebase-admin');
admin.initializeApp();

exports.notify = onDocumentWritten('cw/data', async (e) => {
  const before = (e.data.before.data() || {}).d || [];
  const after = (e.data.after.data() || {}).d || [];
  const key = (x) => x.ch + '|' + x.from;
  const old = new Map(before.map((x) => [key(x), x]));
  const msgs = [];
  for (const x of after) {
    const o = old.get(key(x));
    if (!o && !x.to && (x.type || 'Down') !== 'Unknown') {
      msgs.push([`${x.ch}: ${x.plan ? 'planned maintenance' : (x.type || 'Down')}`, x.why || '']);
    } else if (o && !o.to && x.to) {
      msgs.push([`${x.ch} restored`, x.why || '']);
    }
  }
  if (!msgs.length) return;
  const db = admin.firestore();
  const tokens = (await db.collection('tokens').get()).docs.map((d) => d.id);
  if (!tokens.length) return;
  for (const [title, body] of msgs) {
    const r = await admin.messaging().sendEachForMulticast({tokens, notification: {title, body}, android: {priority: 'high'}});
    r.responses.forEach((x, i) => {
      const c = (x.error && x.error.code) || '';
      if (!x.success && /not-registered|invalid-registration/.test(c)) db.collection('tokens').doc(tokens[i]).delete();
    });
  }
});
