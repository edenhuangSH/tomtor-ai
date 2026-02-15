import { NextRequest, NextResponse } from "next/server";
import { getSystemPrompt } from "@/lib/ai";

export async function POST(request: NextRequest) {
  try {
    const { messages, course } = await request.json();
    const apiKey = process.env.OPENAI_API_KEY;

    if (!apiKey) {
      // Return a helpful mock response when no API key is configured
      return NextResponse.json({
        message: getMockResponse(messages),
      });
    }

    // Call OpenAI API
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: getSystemPrompt(course) },
          ...messages.map((m: { role: string; content: string }) => ({
            role: m.role,
            content: m.content,
          })),
        ],
        temperature: 0.7,
        max_tokens: 1500,
      }),
    });

    if (!response.ok) {
      const error = await response.text();
      console.error("OpenAI API error:", error);
      return NextResponse.json({
        message: getMockResponse(messages),
      });
    }

    const data = await response.json();
    return NextResponse.json({
      message: data.choices[0].message.content,
    });
  } catch (error) {
    console.error("Chat API error:", error);
    return NextResponse.json(
      { error: "Failed to generate response" },
      { status: 500 }
    );
  }
}

// ─── Mock responses for when no API key is available ─────────────
function getMockResponse(messages: { role: string; content: string }[]): string {
  const lastMessage = messages[messages.length - 1]?.content?.toLowerCase() || "";

  if (lastMessage.includes("derivative") || lastMessage.includes("differentiat")) {
    return `Great question about **differentiation**! Let me walk you through this step by step.

**Key Rules of Differentiation:**

1. **Power Rule:** If $f(x) = x^n$, then $f'(x) = nx^{n-1}$

2. **Chain Rule:** If $f(x) = g(h(x))$, then $f'(x) = g'(h(x)) \\cdot h'(x)$

3. **Product Rule:** $(uv)' = u'v + uv'$

4. **Quotient Rule:** $\\left(\\frac{u}{v}\\right)' = \\frac{u'v - uv'}{v^2}$

**Example:** Find the derivative of $f(x) = 3x^4 - 2x^2 + 5x$

**Step 1:** Apply the power rule to each term:
$$f'(x) = 3 \\cdot 4x^3 - 2 \\cdot 2x + 5$$

**Step 2:** Simplify:
$$f'(x) = 12x^3 - 4x + 5$$

💡 **Key Takeaway:** The power rule is your most-used tool in IB calculus. Practice it until it becomes automatic!

Would you like me to give you a practice problem to try?`;
  }

  if (lastMessage.includes("integral") || lastMessage.includes("integrat")) {
    return `Let's explore **integration** together! 📐

Integration is the reverse process of differentiation. Here's how to think about it:

**The Power Rule for Integration:**
$$\\int x^n \\, dx = \\frac{x^{n+1}}{n+1} + C \\quad (n \\neq -1)$$

**Example:** Evaluate $\\int (4x^3 - 6x + 2) \\, dx$

**Step 1:** Integrate each term using the power rule:
- $\\int 4x^3 \\, dx = \\frac{4x^4}{4} = x^4$
- $\\int -6x \\, dx = \\frac{-6x^2}{2} = -3x^2$
- $\\int 2 \\, dx = 2x$

**Step 2:** Combine and add the constant of integration:
$$\\int (4x^3 - 6x + 2) \\, dx = x^4 - 3x^2 + 2x + C$$

💡 **Key Takeaway:** Always remember the $+C$ for indefinite integrals! It's a common mark lost on IB exams.

Want me to explain definite integrals or give you a practice problem?`;
  }

  if (lastMessage.includes("probability") || lastMessage.includes("bayes")) {
    return `Let's tackle **probability**! 🎲

Here are the key formulas you need for IB Math:

**Addition Rule:**
$$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$$

**Conditional Probability:**
$$P(A|B) = \\frac{P(A \\cap B)}{P(B)}$$

**Example:** In a class of 30 students, 18 study French, 15 study Spanish, and 8 study both. What is the probability a randomly chosen student studies French or Spanish?

**Step 1:** Identify the values:
- $P(F) = \\frac{18}{30}$, $P(S) = \\frac{15}{30}$, $P(F \\cap S) = \\frac{8}{30}$

**Step 2:** Apply the addition rule:
$$P(F \\cup S) = \\frac{18}{30} + \\frac{15}{30} - \\frac{8}{30} = \\frac{25}{30} = \\frac{5}{6}$$

💡 **Key Takeaway:** Always draw a Venn diagram on your IB exam — it helps visualize the problem and avoids silly mistakes!

Would you like to explore conditional probability or Bayes' theorem?`;
  }

  // Default response
  return `Hello! I'm **TomTor**, your IB Math tutor! 🎓

I'm here to help you with your IB Mathematics studies at AISB. Here are some things I can help you with:

- 📝 **Explain concepts** — Ask me about any IB Math topic
- 🧮 **Solve problems** — I'll show you step-by-step solutions
- 💡 **Give hints** — If you're stuck, I'll guide you without giving it away
- 📊 **Exam tips** — I know what IB examiners look for

**Try asking me something like:**
- "How do I find the derivative of $\\sin(x^2)$?"
- "Explain the binomial theorem with an example"
- "Help me solve $\\int_0^1 x e^x \\, dx$"
- "What's the difference between permutations and combinations?"

What would you like to work on today? 😊`;
}
