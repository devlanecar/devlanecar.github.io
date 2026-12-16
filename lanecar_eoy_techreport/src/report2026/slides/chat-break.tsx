export const CHAT_BREAK_TITLE = 'Quick Chat Break';

const QUESTIONS = [
  {
    prompt: <>If saying <em>“Can you see my screen?”</em> counted as a contribution, who here would be employee of the month?</>,
    response: 'Type a name',
  },
  {
    prompt: 'You’ve checked the monitor’s power, input, and cable. The PC powers on, but there’s still no picture. What do you do next?',
    response: 'Pick A–D',
    options: [
      'Change the processor',
      'Replace the screen',
      'Check whether the RAM is seated properly',
      'Start ranting about the cost of a new PC',
    ],
  },
  {
    prompt: <>If you could hit <kbd>Ctrl+Z</kbd> once in real life, what would you undo?</>,
    response: 'Type your answer',
  },
  {
    prompt: 'If your download button could get you anything in real life, what would you download?',
    response: 'Pick A–D',
    options: [
      'Every movie, including the ones that haven’t been made yet',
      'The entire history of the world',
      'My ex’s chat history',
      'I think I need five download buttons',
    ],
  },
];

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

export function ChatBreak() {
  return (
    <div className="r26-slide r26-chat-break">
      <header className="r26-chat-header">
        <h2>{CHAT_BREAK_TITLE}</h2>
        <p>Drop your answers in the chat.</p>
      </header>
      <ol className="r26-chat-grid" role="list">
        {QUESTIONS.map(({ prompt, response, options }, index) => (
          <li key={index} className="r26-chat-card" data-options={!!options}>
            <div className="r26-chat-card-head">
              <span className="r26-chat-number">{index + 1}</span>
              <span>{response}</span>
            </div>
            <h3>{prompt}</h3>
            {options && (
              <ol className="r26-chat-options" role="list">
                {options.map((option, i) => (
                  <li key={option}>
                    <span className="r26-chat-letter">{OPTION_LETTERS[i]}</span>
                    <span>{option}</span>
                  </li>
                ))}
              </ol>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}
