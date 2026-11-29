import PropTypes from 'prop-types'

export default function ConnectionSettings({ connections, busy = false }) {
  const { draft, status } = connections
  const message = {
    saved: 'Saved in this browser',
    editing: 'Saving changes…',
    invalid: 'Enter two HTTPS URLs from different providers and a wait between 0.25 and 60 seconds.',
    unavailable: 'Browser storage is unavailable. Changes may be lost when you close the page.',
  }[status]
  return <>
    <p className="lede">Use two independent Ethereum Mainnet providers to verify balances and transactions.</p>
    <details className="disclosure connection-help">
      <summary>How to obtain working web3 endpoints</summary>
      <ul className="help">
        <li>Create accounts with two independent providers such as <a href="https://dashboard.alchemy.com/signup" target="_blank" rel="noopener noreferrer">Alchemy</a>, <a href="https://drpc.org/login" target="_blank" rel="noopener noreferrer">dRPC</a>, <a href="https://dashboard.blockpi.io/" target="_blank" rel="noopener noreferrer">BlockPI</a>, <a href="https://dashboard.quicknode.com/signup" target="_blank" rel="noopener noreferrer">Quicknode</a>, <a href="https://www.ankr.com/rpc/" target="_blank" rel="noopener noreferrer">Ankr</a> or <a href="https://developer.metamask.io/" target="_blank" rel="noopener noreferrer">Infura</a>. Select Ethereum Mainnet and copy the HTTPS endpoint from each provider’s dashboard. A free plan will cover community wallet usage in most cases.</li>
        <li>Endpoint examples: <code>https://eth-mainnet.g.alchemy.com/v2/YOUR_API_KEY</code>, <code>https://lb.drpc.live/ethereum/YOUR_API_KEY</code>, <code>https://ethereum.blockpi.network/v1/rpc/YOUR_API_KEY</code>, <code>https://YOUR_ENDPOINT.quiknode.pro/YOUR_API_KEY</code>, <code>https://rpc.ankr.com/eth/YOUR_API_KEY</code>, <code>https://mainnet.infura.io/v3/YOUR_API_KEY</code>.</li>
        <li>If a provider limits requests, increase the wait. Changing the wait preserves progress. Changing a provider starts a separate search for those sources.</li>
      </ul>
    </details>
    <div className="fields">
      {draft.sources.map((url, index) => <div className="field" key={index}>
        <label htmlFor={'source-' + index}>Provider {index + 1} HTTPS URL</label>
        <input id={'source-' + index} type="url" autoComplete="off" spellCheck="false" value={url}
          disabled={busy} onBlur={connections.persist} onChange={event => connections.update({
            ...draft,
            sources: draft.sources.map((value, position) => position === index ? event.target.value : value)
          })} />
      </div>)}
      <label htmlFor="recovery-cooldown">Wait between scan requests (seconds)</label>
      <input id="recovery-cooldown" type="number" min="0.25" max="60" step="0.25" inputMode="decimal" value={draft.cooldownSeconds}
        disabled={busy} onBlur={connections.persist} onChange={event => connections.update({ ...draft, cooldownSeconds: event.target.value })} />
      {message && <p className="muted" role="status">{message}</p>}
      <button type="button" className="secondary" disabled={busy} onClick={connections.reset}>Restore default settings</button>
    </div>
  </>
}

ConnectionSettings.propTypes = { connections: PropTypes.object.isRequired, busy: PropTypes.bool }
