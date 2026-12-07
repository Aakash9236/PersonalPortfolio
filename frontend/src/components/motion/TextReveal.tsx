import { motion } from 'framer-motion';

interface TextRevealProps {
  text: string;
  className?: string;
  delay?: number;
  mode?: 'words' | 'chars';
}

export function TextReveal({ text, className = '', delay = 0, mode = 'words' }: TextRevealProps) {
  const tokens = mode === 'chars' ? text.split('') : text.split(' ');

  return (
    <span className={`inline-flex flex-wrap ${className}`}>
      {tokens.map((token, index) => (
        <span key={`${token}-${index}`} className="inline-block overflow-hidden">
          <motion.span
            initial={{ y: '105%', opacity: 0, filter: 'blur(6px)' }}
            whileInView={{ y: '0%', opacity: 1, filter: 'blur(0px)' }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{
              duration: 0.55,
              delay: delay + index * (mode === 'chars' ? 0.018 : 0.045),
              ease: [0.22, 1, 0.36, 1],
            }}
            className="inline-block"
          >
            {token}
            {mode === 'words' && index < tokens.length - 1 ? '\u00A0' : ''}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
