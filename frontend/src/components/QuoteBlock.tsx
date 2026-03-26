interface QuoteBlockProps {
  text: string;
  author: string;
  source?: string;
}

function QuoteBlock({ text, author, source }: QuoteBlockProps) {
  return (
    <div className="quote-block">
      <p className="quote-block__text">{text}</p>
      <p className="quote-block__author">— {author}</p>
      {source && <p className="quote-block__source">{source}</p>}
    </div>
  );
}

export default QuoteBlock;
