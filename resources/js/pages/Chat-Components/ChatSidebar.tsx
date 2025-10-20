// @ts-nocheck

import { MODELS } from "@/Model";


function ChatSidebar({
    model,
    setModel,
    temperature,
    setTemperature,
    clearAll,
}) {
    return (
        <aside className="card sidebar">
            <div>
                <h3>Model List</h3>
                <p className="small">Choose a model to chat.</p>
                <div className="models">
                    {MODELS.map((m) => (
                        <button key={m.id} onClick={() => setModel(m.id)}>
                            <span className="badge">LLM</span>
                            <span>{m.label}</span>
                        </button>
                    ))}
                </div>
            </div>
            <hr className="sep" />
            <div className="row">
                <div className="small">Temperature</div>
                <input
                    className="slider"
                    type="range"
                    min={'0'}
                    max={'1'}
                    step={'0.1'}
                    value={temperature}
                    onChange={(e) => setTemperature(parseFloat(e.target.value))}
                />
                <div className="small">{temperature.toFixed(1)}</div>
            </div>
        </aside>
    );
}

export default ChatSidebar;