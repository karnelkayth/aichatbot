import React from 'react';
import '../Style/Chat.css';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import {customTheme} from '../Style/CustomTheme'

const AiResult = ({ Message }) => {
  return (
    <div className="top-result-sec">
      {Message.map((msg, index) => {
        const isUser = msg.role === 'user';
        return (
          <div
            key={index}
            className={`message-bubble ${isUser ? 'user-bubble' : 'assistant-bubble'}`}
          >
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                code({ inline, className, children }) {
                  const match = /language-(\w+)/.exec(className || '');
                  return !inline ? (
                    <SyntaxHighlighter
                      language={match?.[1] || 'javascript'}
                      style={customTheme}
                      customStyle={{
                        backgroundColor: '#f9f9f9',
                        borderRadius: '10px',
                        padding: '1rem',
                        fontSize: '13px',
                      }}
                    >
                      {String(children).replace(/\n$/, '')}
                    </SyntaxHighlighter>
                  ) : (
                    <code className="inline-code">{children}</code>
                  );
                },
              }}
            >
              {msg.text}
            </ReactMarkdown>
          </div>
        );
      })}
    </div>
  );
};

export default AiResult;
