
const ChatInput = () => {

  const [inputValue, setInputValue] = React.useState('');

  function saveInputValue(event) {
    setInputValue(event.target.value)
  }

  function sendMessage() {
    setNewMessages([
      newMessage,{
      message: 'thanks',
      sender: 'user',
      id: crypto.randomUUID()
      }
    ]);

  }

  return (
    <div>
      <input
        placeholder='Send a message!'
        onChange={saveInputValue}
      />
      <button onClick={sendMessage}>Send</button>
    </div>
  );
}
