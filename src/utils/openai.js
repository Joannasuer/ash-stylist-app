// Legacy chat delegates to the same server endpoint. No browser provider credentials.
export async function askAshAI(message) {
  const response = await fetch("/api/chat", {
    method: "POST", headers: {"Content-Type":"application/json"}, body: JSON.stringify({message})
  });
  const result = await response.json();
  if (!response.ok || !result.text) throw Error("Styling unavailable");
  return result;
}

export async function saveMessageToHistory(userId, message, sender, suggestedLook = null) {
  const { supabase } = await import('./supabase');

  try {
    await supabase.from('chat_history').insert({
      user_id: userId,
      message,
      sender,
      suggested_look: suggestedLook
    });
  } catch (error) {
    console.error('Failed to save chat history:', error);
  }
}

export async function loadChatHistory(userId, limit = 20) {
  const { supabase } = await import('./supabase');

  try {
    const { data, error } = await supabase
      .from('chat_history')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: true })
      .limit(limit);

    if (error) throw error;

    return data.map(msg => ({
      sender: msg.sender,
      text: msg.message,
      suggestedLook: msg.suggested_look
    }));
  } catch (error) {
    console.error('Failed to load chat history:', error);
    return [];
  }
}
