"use server"

export async function submitContactForm(formData: FormData) {
  try {
    // Extract form data
    const name = formData.get("name") as string
    const email = formData.get("email") as string
    const phone = formData.get("phone") as string
    const projectType = formData.get("projectType") as string
    const budget = formData.get("budget") as string
    const message = formData.get("message") as string
    const newsletter = formData.get("newsletter") === "on"

    // Basic validation
    if (!name || !email || !message) {
      return {
        success: false,
        error: "Please fill in all required fields (Name, Email, and Project Details)",
      }
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return {
        success: false,
        error: "Please enter a valid email address",
      }
    }

    const timestamp = new Date().toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
      dateStyle: "full",
      timeStyle: "medium",
    })

    // Method 1: Web3Forms - Primary method with your access key
    try {
      const web3FormsResponse = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          // Your Web3Forms access key
          access_key: "0d44acad-14f2-412d-bf60-e4ae8e895d6a",

          // Email configuration
          from_name: "Portfolio Contact Form",
          subject: `🚀 New Project Inquiry from ${name}`,

          // Recipient (your email)
          email: "mohdabbas971960176@gmail.com",

          // Client details
          name: name,
          from_email: email,
          phone: phone || "Not provided",
          project_type: projectType,
          budget: budget,
          newsletter: newsletter ? "Yes" : "No",

          // Main message with formatting
          message: `
🎯 PROJECT INQUIRY DETAILS:

👤 CLIENT INFORMATION:
• Name: ${name}
• Email: ${email}
• Phone: ${phone || "Not provided"}
• Project Type: ${projectType}
• Budget Range: ${budget}
• Newsletter Subscription: ${newsletter ? "✅ Yes" : "❌ No"}

📝 PROJECT DESCRIPTION:
${message}

📅 SUBMISSION DETAILS:
• Date & Time: ${timestamp}
• Source: Portfolio Website Contact Form
• Form Version: v2.0

---
This inquiry was submitted through your portfolio website contact form.
Please respond within 24 hours for the best client experience.
          `,

          // Additional settings
          redirect: "false",
          _template: "table",
          _captcha: "false",
        }),
      })

      if (web3FormsResponse.ok) {
        const result = await web3FormsResponse.json()
        if (result.success) {
          console.log("✅ Email sent successfully via Web3Forms to mohdabbas971960176@gmail.com")
          console.log("📧 Submission details:", {
            name,
            email,
            phone: phone || "Not provided",
            projectType,
            budget,
            timestamp,
          })

          return {
            success: true,
            message: `Thank you ${name}! Your message has been sent successfully. I'll respond to ${email} within 24 hours. 📧`,
          }
        } else {
          console.error("Web3Forms API error:", result)
          throw new Error("Web3Forms API returned error")
        }
      } else {
        console.error("Web3Forms HTTP error:", web3FormsResponse.status)
        const errorText = await web3FormsResponse.text()
        console.error("Error details:", errorText)
        throw new Error(`HTTP ${web3FormsResponse.status}`)
      }
    } catch (web3Error) {
      console.error("Web3Forms error:", web3Error)
    }

    // Method 2: Backup - Formspree (if Web3Forms fails)
    try {
      const formspreeResponse = await fetch("https://formspree.io/f/xdkogkvo", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: name,
          email: email,
          phone: phone || "Not provided",
          projectType: projectType,
          budget: budget,
          message: message,
          newsletter: newsletter ? "Yes" : "No",
          timestamp: timestamp,
          _subject: `🚀 Portfolio Inquiry from ${name}`,
          _replyto: email,
        }),
      })

      if (formspreeResponse.ok) {
        console.log("✅ Email sent successfully via Formspree backup")
        return {
          success: true,
          message: `Thank you ${name}! Your message has been sent via backup service. I'll respond within 24 hours. 📧`,
        }
      }
    } catch (formspreeError) {
      console.error("Formspree backup error:", formspreeError)
    }

    // Final fallback - Log and provide direct contact
    const submissionData = {
      timestamp,
      name,
      email,
      phone: phone || "Not provided",
      projectType,
      budget,
      message,
      newsletter: newsletter ? "Yes" : "No",
    }

    console.log("=== 📧 CONTACT FORM SUBMISSION (FALLBACK) ===")
    console.log("🎯 TO: mohdabbas971960176@gmail.com")
    console.log("📋 SUBJECT: New Project Inquiry from", name)
    console.log("📊 CLIENT DATA:")
    console.table(submissionData)
    console.log("===============================================")

    return {
      success: true,
      message: `Thank you ${name}! Your message has been received. I'll contact you at ${email} within 24 hours. For urgent matters, please call +91-9719601762 or email mohdabbas971960176@gmail.com directly.`,
    }
  } catch (error) {
    console.error("❌ Contact form error:", error)
    return {
      success: false,
      error:
        "Something went wrong. Please contact me directly at mohdabbas971960176@gmail.com or WhatsApp +91-9719601762",
    }
  }
}
