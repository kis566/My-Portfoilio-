import { motion } from "framer-motion";

const agents = [
  { number: "01", name: "Orchestrator", task: "Breaks the brief into tasks", icon: "⌘" },
  { number: "02", name: "Architect", task: "Plans the implementation", icon: "◇" },
  { number: "03", name: "Builder", task: "Builds the interface", icon: "⌁" },
  { number: "04", name: "Reviewer", task: "Checks the result", icon: "✓" },
];

const terminalLines = [
  { prompt: "$", text: ' agentic run --goal "ship a polished UI"', type: "command" },
  { prompt: "01", text: " Orchestrator  →  task plan created", type: "output" },
  { prompt: "02", text: " Architect     →  components mapped", type: "output" },
  { prompt: "03", text: " Builder       →  interface assembled", type: "output" },
  { prompt: "04", text: " Reviewer      →  checks passed", type: "success" },
];

export default function AgenticBuild() {
  return (
    <section className="agent-section section-shell" id="lab">
      <div className="section-heading agent-section-heading">
        <div>
          <p className="eyebrow"><span className="section-number">02</span> AGENTIC BUILD / EXPERIMENT 001</p>
          <h2>More than one<br /><span>pair of hands.</span></h2>
        </div>
        <p className="section-intro">
          A small look at how I think about agentic software: focused roles, a clear plan, and a human checking the work.
        </p>
      </div>

      <div className="agent-console">
        <div className="agent-flow">
          <div className="agent-flow-heading">
            <span>BUILD PIPELINE</span>
            <span className="agent-run-state"><i /> SIMULATED RUN</span>
          </div>
          <div className="agent-list">
            {agents.map((agent, index) => (
              <motion.div
                className="agent-row"
                key={agent.number}
                initial={{ opacity: 0, x: -18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
              >
                <span className="agent-number">{agent.number}</span>
                <span className="agent-icon">{agent.icon}</span>
                <span className="agent-copy"><strong>{agent.name}</strong><small>{agent.task}</small></span>
                <span className="agent-done">DONE</span>
              </motion.div>
            ))}
          </div>
          <div className="agent-flow-footer"><span>HUMAN-IN-THE-LOOP</span><span>PLAN <i>→</i> BUILD <i>→</i> VERIFY</span></div>
        </div>

        <motion.div
          className="agent-terminal"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, delay: 0.12 }}
        >
          <div className="terminal-topbar">
            <div className="terminal-lights"><i /><i /><i /></div>
            <span>kishan@workstation: ~/agentic-build</span>
            <span className="terminal-live">● SIMULATION</span>
          </div>
          <div className="terminal-content">
            <div className="terminal-file"><span>RUN LOG</span><span>demo.run.ts</span></div>
            <div className="terminal-log">
              {terminalLines.map((line, index) => (
                <motion.p
                  className={`terminal-line terminal-${line.type}`}
                  key={line.prompt}
                  initial={{ opacity: 0, x: -8 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: 0.3 + index * 0.18 }}
                >
                  <span>{line.prompt}</span>{line.text}
                </motion.p>
              ))}
              <p className="terminal-line terminal-ready"><span>›</span> Ready for the next idea<span className="terminal-caret" /></p>
            </div>
          </div>
          <div className="terminal-bottom"><span>LOCAL CONCEPT · NO LIVE AGENTS CONNECTED</span><span>EXIT CODE 0</span></div>
        </motion.div>
      </div>
      <p className="agent-disclaimer">Interface concept only — this visual demo does not connect to external AI agents.</p>
    </section>
  );
}
