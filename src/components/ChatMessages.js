const ChatMessages = () => {
  

  function addNewMessage() {
    setNewMessages([
      newMessage,{
      message: 'thanks',
      sender: 'user',
      id: crypto.randomUUID()
      }
    ]);
  }

  const chatMessageComponent = newMessage.map((chatMessage) => {
    return (
      <ChatMessage
        message={chatMessage.message}
        sender={chatMessage.sender}
        key={chatMessage.id}
      />
    );
  });

  return (
    <>
      <button onClick={addNewMessage}>Add New Message</button>
      {chatMessageComponent}
    </>
  );
}
