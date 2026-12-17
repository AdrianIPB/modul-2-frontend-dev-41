/* using props to make universal interface */

interface ButtonProps {
  text: string;
  backgroundColor: string;
  width?: string;
}

export default function Button(props: ButtonProps) {
  return (
    <button
      style={{
        backgroundColor: `${props?.backgroundColor}`,
        width: `${props?.width}`,
      }}
    >
      {props?.text}
    </button>
  );
}
