"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { MessageCircle, Send, X, User, Bot, Minimize2, Maximize2 } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

interface Message {
  id: string
  type: "user" | "bot"
  content: string
  timestamp: Date
}

export function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [isMinimized, setIsMinimized] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      type: "bot",
      content:
        "Hi! I'm Abbas AI Assistant 🤖 I can help you learn about Mohd Abbas's skills, projects, experience, and also solve programming problems. What would you like to know?",
      timestamp: new Date(),
    },
  ])
  const [inputValue, setInputValue] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const knowledgeBase = {
    personal: {
      name: "Mohd Abbas",
      location: "Fazalpur Khas, Najibabad, Uttar Pradesh, India – 246763",
      phone: "+91-9719601762",
      email: "mohdabbas971960176@gmail.com",
      title: "Full-Stack Software Engineer | Django | React | AI-enabled Products",
      education: "Completed a B.Tech in Computer Science Engineering at Dev Bhoomi Uttarakhand University (2022–2026)",
      github: "https://github.com/ERmohammadabbas/ERmohammadabbas",
      linkedin: "https://www.linkedin.com/in/mohd-+917017939209a7824a2b9",
      geeksforgeeks:
        "https://www.geeksforgeeks.org/user/mohdabbas971960176/?_gl=1*2qmsev*_up*MQ..*_gs*MQ..&gclid=Cj0KCQjwqebEBhD9ARIsAFZMbfzgFaHAJOis-nAQ6gKshGNXL3caevNXo6IoTEK4qtTmZCToL5vjvTcaAlfdEALw_wcB&gbraid=0AAAAAC9yBkAvwz0HQutayw8HD_xi3I_pM",
    },
    skills: {
      languages: ["Python", "JavaScript", "SQL"],
      webDev: ["Django", "Flask", "FastAPI", "REST APIs", "Microservices", "React.js", "jQuery", "Bootstrap", "HTML", "CSS"],
      aiMl: ["NumPy", "Pandas", "Matplotlib", "OpenCV", "LangChain", "LangGraph", "Hugging Face", "RAG", "Ollama", "BeautifulSoup"],
      data: ["MySQL", "PostgreSQL", "MongoDB", "SQLite"],
      quality: ["Unit Testing", "Selenium", "PyTest", "SonarQube", "SonarCloud", "SonarLint"],
      devOps: ["Git", "GitHub", "Docker", "Kubernetes", "CI/CD", "Kafka", "Celery", "Redis", "Prometheus", "Grafana", "Kibana", "AWS EC2", "AWS S3", "AWS IAM", "AWS Lambda", "PythonAnywhere", "Postman"],
    },
    experience: [
      {
        company: "Codigo Mantra Pvt Ltd",
        role: "Full Stack Engineer",
        duration: "Jan 2026 – Present",
        achievements: ["Built full stack applications with Django, React.js, and REST APIs", "Integrated Google Calendar and Zoho Meeting APIs", "Improved performance with Redis caching and database optimization"],
      },
      {
        company: "Frshar Cosmos Pvt Ltd",
        role: "Software Engineer Intern",
        duration: "June 2025 – December 2025",
        achievements: ["Delivered REST APIs with Django, MySQL, and MongoDB", "Automated deployments with Docker and CI/CD", "Implemented JWT authentication and PyTest automation"],
      },
    ],
    projects: [
      {
        name: "BellsCRM – NDIS Care Management Platform",
        tech: ["Python", "Django", "REST APIs", "MySQL", "Docker", "Kubernetes", "Prometheus", "Grafana"],
        description: "Multi-tenant care management platform for participant records, service delivery, incidents, risk, and compliance workflows.",
      },
      {
        name: "MVP Hiring Platform",
        tech: ["Django", "REST APIs", "MySQL", "AI", "Automation"],
        description: "Recruitment MVP for role matching, candidate evaluation, and verified shortlists.",
      },
      {
        name: "Codigo Mantra Website",
        tech: ["Django", "AWS S3", "Zoho Meeting API", "Google Calendar API", "Redis"],
        description: "CMS-driven corporate website with integrated availability and meeting booking workflows.",
      },
      {
        name: "My Way Support Tasmania",
        tech: ["Django", "JavaScript", "HTML", "CSS"],
        description: "Responsive NDIS services website with participant information and enquiry workflows.",
      },
      {
        name: "Fresher Mail - AI Email Assistant",
        tech: ["Python", "React.js", "OpenCV", "TensorFlow", "Keras", "Hugging Face", "WebSockets"],
        description: "Email assistant combining secure face and voice authentication with AI-powered message workflows.",
      },
      {
        name: "E-commerce Website",
        tech: ["React", "Django", "PostgreSQL", "Stripe"],
        description: "Full-stack e-commerce platform with payment integration",
      },
      {
        name: "AI Chatbot Portfolio Assistant",
        tech: ["OpenAI API", "React", "Flask"],
        description: "AI-powered chatbot for portfolio interaction",
      },
      {
        name: "Video Conferencing App",
        tech: ["WebRTC", "Socket.IO", "Node.js", "React"],
        description: "Real-time video conferencing with screen sharing",
      },
      {
        name: "Diabetes Prediction System",
        tech: ["Python", "Sklearn", "ML"],
        description: "ML model with 83.12% accuracy for healthcare diagnostics",
      },
      {
        name: "School Management System",
        tech: ["Django", "SQLite", "REST API"],
        description: "Role-based school management with automated notifications",
      },
      {
        name: "Face Guard Attendance System",
        tech: ["OpenCV", "Flask", "Python"],
        description: "99% accuracy facial recognition attendance system",
      },
    ],
    contact: {
      email: "mohdabbas971960176@gmail.com",
      phone: "+91-9719601762",
      location: "Fazalpur Khas, Najibabad, Uttar Pradesh, India",
      github: "https://github.com/ERmohammadabbas/ERmohammadabbas",
      linkedin: "https://www.linkedin.com/in/mohd-+917017939209a7824a2b9",
      resume: "https://drive.google.com/file/d/1LNBQlpvheGscCF9HFU3PU4E3og-6McWj/view",
    },
  }

  const generateResponse = (userInput: string): string => {
    const input = userInput.toLowerCase()

    // Personal information queries
    if (input.includes("name") || input.includes("who is")) {
      return `${knowledgeBase.personal.name} is a ${knowledgeBase.personal.title} from ${knowledgeBase.personal.location}. ${knowledgeBase.personal.education}.`
    }

    if (
      input.includes("contact") ||
      input.includes("email") ||
      input.includes("phone") ||
      input.includes("social") ||
      input.includes("profile") ||
      input.includes("resume") ||
      input.includes("cv")
    ) {
      return `You can reach Abbas at:
📧 ${knowledgeBase.contact.email}
📞 ${knowledgeBase.contact.phone}
📍 ${knowledgeBase.contact.location}

🔗 **Social Profiles:**
• GitHub: ${knowledgeBase.contact.github}
• LinkedIn: ${knowledgeBase.contact.linkedin}
• GeeksforGeeks: ${knowledgeBase.personal.geeksforgeeks}

📄 **Resume:** ${knowledgeBase.contact.resume}`
    }

    // Skills queries
    if (input.includes("skill") || input.includes("technology") || input.includes("tech stack")) {
      return `Abbas works across these areas:

🐍 **Languages**: ${knowledgeBase.skills.languages.join(", ")}

🌐 **Web Development**: ${knowledgeBase.skills.webDev.join(", ")}

🤖 **AI/ML**: ${knowledgeBase.skills.aiMl.join(", ")}

🗄️ **Databases**: ${knowledgeBase.skills.data.join(", ")}

✅ **Testing & Code Quality**: ${knowledgeBase.skills.quality.join(", ")}

⚙️ **DevOps & Tools**: ${knowledgeBase.skills.devOps.join(", ")}`
    }

    // Experience queries
    if (input.includes("experience") || input.includes("internship") || input.includes("work")) {
      let response = "Abbas has 1.5 years of professional experience and has solved 400+ DSA problems:\n\n"
      knowledgeBase.experience.forEach((exp, index) => {
        response += `${index + 1}. **${exp.role}** at **${exp.company}** (${exp.duration})\n`
        exp.achievements.forEach((achievement) => {
          response += `   • ${achievement}\n`
        })
        response += "\n"
      })
      return response
    }

    // Projects queries
    if (input.includes("project") || input.includes("portfolio")) {
      let response = "Here are selected projects from Abbas's portfolio:\n\n"
      knowledgeBase.projects.forEach((project, index) => {
        response += `${index + 1}. **${project.name}**\n   Tech: ${project.tech.join(", ")}\n   ${project.description}\n\n`
      })
      return response
    }

    // Programming help - Python
    if (input.includes("python") && (input.includes("help") || input.includes("code") || input.includes("problem"))) {
      return `I can help you with Python programming! Here are some common solutions:

**🐍 Python Basics:**
• Variables: \`name = "John"\`, \`age = 25\`
• Lists: \`fruits = ["apple", "banana"]\`
• Loops: \`for item in list:\` or \`while condition:\`

**📊 Data Structures:**
• Dictionary: \`person = {"name": "John", "age": 25}\`
• Sets: \`unique_items = {1, 2, 3}\`
• Tuples: \`coordinates = (10, 20)\`

**🔧 Common Functions:**
• Input: \`user_input = input("Enter name: ")\`
• File handling: \`with open("file.txt", "r") as f:\`
• Error handling: \`try: ... except Exception as e:\`

What specific Python problem are you facing?`
    }

    if (input.includes("django") || input.includes("web development")) {
      return `Abbas specializes in Django! Here's what he can help with:

**🌐 Django Basics:**
• Models: \`class User(models.Model): name = models.CharField(max_length=100)\`
• Views: \`def home(request): return render(request, 'home.html')\`
• URLs: \`path('', views.home, name='home')\`

**🔗 REST APIs:**
• Serializers: \`class UserSerializer(serializers.ModelSerializer)\`
• ViewSets: \`class UserViewSet(viewsets.ModelViewSet)\`
• Authentication: Token-based, JWT, Session auth

**📱 Frontend Integration:**
• CORS setup for React/Vue
• JSON responses: \`return JsonResponse(data)\`
• File uploads and media handling

What Django concept do you need help with?`
    }

    if (input.includes("machine learning") || input.includes("ml") || input.includes("ai")) {
      return `Abbas has strong ML expertise! Here's how to get started:

**📊 Data Preprocessing:**
\`\`\`python
import pandas as pd
import numpy as np
df = pd.read_csv('data.csv')
df.fillna(df.mean(), inplace=True)  # Handle missing values
\`\`\`

**🤖 Model Training:**
\`\`\`python
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2)
model = RandomForestClassifier()
model.fit(X_train, y_train)
\`\`\`

**📈 Model Evaluation:**
• Accuracy: \`accuracy_score(y_test, predictions)\`
• Confusion Matrix: \`confusion_matrix(y_test, predictions)\`
• Classification Report: \`classification_report(y_test, predictions)\`

What ML problem are you working on?`
    }

    // Comprehensive Python explanations
    if (input.includes("what is python") || input.includes("explain python") || input.includes("python kya hai")) {
      return `🐍 **Python Programming Language - Complete Guide:**

**What is Python?**
Python is a high-level, interpreted programming language created by Guido van Rossum in 1991. It's known for its simple, readable syntax and powerful capabilities.

**🌟 Key Features:**
• **Easy to Learn** - Simple, English-like syntax
• **Versatile** - Web development, AI/ML, automation, data science
• **Cross-platform** - Runs on Windows, Mac, Linux
• **Large Community** - Millions of developers worldwide
• **Rich Libraries** - 300,000+ packages available

**📚 Python Basics:**
\`\`\`python
# Variables and Data Types
name = "Abbas"           # String
age = 22                 # Integer
height = 5.8            # Float
is_student = True       # Boolean

# Lists (Arrays)
fruits = ["apple", "banana", "orange"]
numbers = [1, 2, 3, 4, 5]

# Dictionaries (Key-Value pairs)
person = {
    "name": "Abbas",
    "age": 22,
    "skills": ["Python", "Django", "ML"]
}
\`\`\`

**🔄 Control Structures:**
\`\`\`python
# If-else statements
if age >= 18:
    print("Adult")
else:
    print("Minor")

# Loops
for fruit in fruits:
    print(fruit)

for i in range(5):
    print(i)  # Prints 0, 1, 2, 3, 4

# While loop
count = 0
while count < 5:
    print(count)
    count += 1
\`\`\`

**⚙️ Functions:**
\`\`\`python
def greet(name):
    return f"Hello, {name}!"

def add_numbers(a, b):
    return a + b

# Function call
message = greet("Abbas")
result = add_numbers(10, 20)
\`\`\`

**🎯 Why Choose Python?**
• **Beginner-friendly** - Perfect first programming language
• **High demand** - Top 3 most popular programming languages
• **Great salary** - Python developers earn well
• **Future-proof** - Used in AI, ML, data science (growing fields)

**💼 Career Opportunities:**
• Web Developer (Django, Flask)
• Data Scientist
• Machine Learning Engineer
• Automation Engineer
• Backend Developer

**🚀 Getting Started:**
1. Install Python from python.org
2. Use IDE like VS Code or PyCharm
3. Start with basic syntax and variables
4. Practice on platforms like HackerRank
5. Build small projects

**📖 Learning Path:**
Week 1-2: Basics (variables, loops, functions)
Week 3-4: Data structures (lists, dictionaries)
Week 5-6: File handling, error handling
Week 7-8: Object-oriented programming
Week 9-10: Libraries (requests, pandas)
Week 11-12: Build your first project

Want to learn more about any specific Python topic?`
    }

    // Add more specific Python concept explanations
    if (input.includes("python syntax") || input.includes("python basics")) {
      return `🐍 **Python Syntax & Basics:**

**📝 Basic Syntax Rules:**
• No semicolons needed at end of lines
• Indentation matters (use 4 spaces)
• Case-sensitive (Name ≠ name)
• Comments start with #

**🔤 Variables:**
\`\`\`python
# No need to declare variable type
name = "Abbas"          # String
age = 22               # Integer
salary = 50000.50      # Float
is_employed = True     # Boolean

# Multiple assignment
x, y, z = 1, 2, 3
a = b = c = 10
\`\`\`

**📊 Data Types:**
\`\`\`python
# Numbers
integer = 42
float_num = 3.14
complex_num = 2 + 3j

# Strings
single_quote = 'Hello'
double_quote = "World"
multi_line = """This is a
multi-line string"""

# Boolean
is_true = True
is_false = False

# Check type
print(type(age))  # <class 'int'>
\`\`\`

**📋 Lists (Arrays):**
\`\`\`python
# Creating lists
fruits = ["apple", "banana", "orange"]
numbers = [1, 2, 3, 4, 5]
mixed = [1, "hello", 3.14, True]

# List operations
fruits.append("mango")      # Add item
fruits.remove("banana")     # Remove item
print(fruits[0])           # Access first item
print(len(fruits))         # Get length
\`\`\`

**📖 Dictionaries:**
\`\`\`python
# Creating dictionary
student = {
    "name": "Abbas",
    "age": 22,
    "course": "B.Tech CSE"
}

# Dictionary operations
print(student["name"])      # Access value
student["grade"] = "A"      # Add new key-value
student.update({"city": "Najibabad"})  # Update multiple
\`\`\`

**🔄 Input/Output:**
\`\`\`python
# Getting user input
name = input("Enter your name: ")
age = int(input("Enter your age: "))

# Printing output
print("Hello", name)
print(f"You are {age} years old")  # f-string formatting
print("Name: {} Age: {}".format(name, age))  # format method
\`\`\`

Need help with any specific Python concept?`
    }

    if (input.includes("python libraries") || input.includes("python modules")) {
      return `📚 **Python Libraries & Modules:**

**🔧 Built-in Modules:**
\`\`\`python
import math
import random
import datetime
import os

# Math operations
print(math.sqrt(16))        # 4.0
print(math.pi)              # 3.14159...

# Random numbers
print(random.randint(1, 10))  # Random number 1-10
print(random.choice(['a', 'b', 'c']))  # Random choice

# Date and time
now = datetime.datetime.now()
print(now.strftime("%Y-%m-%d %H:%M:%S"))

# File operations
files = os.listdir('.')     # List files in current directory
\`\`\`

**🌐 Popular External Libraries:**

**Data Science:**
\`\`\`python
import pandas as pd         # Data manipulation
import numpy as np          # Numerical computing
import matplotlib.pyplot as plt  # Plotting

# Pandas example
df = pd.read_csv('data.csv')
print(df.head())           # Show first 5 rows

# NumPy example
arr = np.array([1, 2, 3, 4, 5])
print(np.mean(arr))        # Calculate mean
\`\`\`

**Web Development:**
\`\`\`python
# Django - Full-featured web framework
from django.http import HttpResponse

def home(request):
    return HttpResponse("Hello World!")

# Flask - Lightweight web framework
from flask import Flask
app = Flask(__name__)

@app.route('/')
def hello():
    return "Hello World!"
\`\`\`

**Machine Learning:**
\`\`\`python
from sklearn.linear_model import LinearRegression
from sklearn.model_selection import train_test_split

# Create and train model
model = LinearRegression()
X_train, X_test, y_train, y_test = train_test_split(X, y)
model.fit(X_train, y_train)
predictions = model.predict(X_test)
\`\`\`

**Web Scraping:**
\`\`\`python
import requests
from bs4 import BeautifulSoup

# Get webpage content
response = requests.get('https://example.com')
soup = BeautifulSoup(response.content, 'html.parser')
title = soup.find('title').text
\`\`\`

**📦 Installing Libraries:**
\`\`\`bash
pip install pandas numpy matplotlib
pip install django flask
pip install requests beautifulsoup4
pip install scikit-learn tensorflow
\`\`\`

**🎯 Abbas's Favorite Libraries:**
• **Django** - Web development
• **Pandas** - Data analysis
• **NumPy** - Mathematical operations
• **Scikit-learn** - Machine learning
• **OpenCV** - Computer vision
• **Matplotlib** - Data visualization

Which library would you like to learn more about?`
    }

    if (input.includes("python vs") || input.includes("python comparison")) {
      return `⚖️ **Python vs Other Languages:**

**🐍 Python vs Java:**
\`\`\`python
# Python - Simple and readable
def greet(name):
    return f"Hello, {name}!"

print(greet("Abbas"))
\`\`\`

\`\`\`java
// Java - More verbose
public class Main {
    public static String greet(String name) {
        return "Hello, " + name + "!";
    }
    
    public static void main(String[] args) {
        System.out.println(greet("Abbas"));
    }
}
\`\`\`

**🐍 Python vs JavaScript:**
| Feature | Python | JavaScript |
|---------|--------|------------|
| **Use Case** | Backend, AI/ML, Data Science | Frontend, Backend (Node.js) |
| **Syntax** | Clean, readable | C-style syntax |
| **Learning** | Easier for beginners | Moderate difficulty |
| **Performance** | Slower execution | Faster execution |

**🐍 Python vs C++:**
| Aspect | Python | C++ |
|--------|--------|-----|
| **Speed** | Slower (interpreted) | Faster (compiled) |
| **Memory** | Automatic management | Manual management |
| **Syntax** | Simple, high-level | Complex, low-level |
| **Development** | Faster development | Slower development |

**🎯 When to Choose Python:**
✅ **Choose Python for:**
• Web development (Django, Flask)
• Data science and analytics
• Machine learning and AI
• Automation and scripting
• Rapid prototyping
• Beginner-friendly projects

❌ **Don't choose Python for:**
• High-performance gaming
• Mobile app development (native)
• System-level programming
• Real-time applications

**📊 Python Popularity:**
• **#1** in Data Science
• **#2** in Web Development
• **#3** Overall programming language
• **Fastest growing** language
• **Highest paid** in many regions

**🚀 Why Abbas Chose Python:**
• Easy to learn and master
• Versatile - web dev to AI/ML
• Great community support
• High demand in job market
• Perfect for building MVPs quickly

**💡 Pro Tip:**
Start with Python if you're a beginner. Once you master Python concepts, learning other languages becomes much easier!

Want to know more about Python in specific domains?`
    }

    // Real-world problem solving
    if (input.includes("how to") || input.includes("solve") || input.includes("problem")) {
      if (input.includes("debug") || input.includes("error") || input.includes("bug")) {
        return `🐛 **Debugging Tips:**

**1. Read Error Messages Carefully:**
• Look at the last line of the traceback
• Identify the file and line number
• Understand what the error type means

**2. Common Debugging Steps:**
• Print variables to see their values
• Use debugger: \`import pdb; pdb.set_trace()\`
• Check data types: \`type(variable)\`
• Verify function inputs and outputs

**3. Systematic Approach:**
• Isolate the problem area
• Test with simple inputs first
• Comment out code sections to narrow down
• Use logging instead of print statements

**4. Online Resources:**
• Stack Overflow for specific errors
• Official documentation
• GitHub issues for libraries

What specific error are you encountering?`
      }

      if (input.includes("learn") || input.includes("start")) {
        return `🚀 **Learning Programming - Step by Step:**

**1. Choose Your First Language:**
• **Python** - Great for beginners, versatile
• **JavaScript** - Essential for web development
• **Java** - Good for understanding OOP concepts

**2. Learning Path:**
• Start with basics: variables, loops, functions
• Practice daily on platforms like HackerRank, LeetCode
• Build small projects to apply knowledge
• Join coding communities and forums

**3. Project Ideas for Beginners:**
• Calculator app
• To-do list
• Weather app using APIs
• Simple web scraper

**4. Resources:**
• Free: freeCodeCamp, Codecademy, YouTube
• Books: "Automate the Boring Stuff with Python"
• Practice: HackerRank, Codewars, LeetCode

What programming area interests you most?`
      }

      return `🧠 **Problem-Solving Approach:**

**1. Understand the Problem:**
• Read the problem statement carefully
• Identify inputs and expected outputs
• Ask clarifying questions if needed

**2. Break It Down:**
• Divide complex problems into smaller parts
• Solve each part step by step
• Use pseudocode to plan your approach

**3. Choose the Right Tools:**
• Select appropriate data structures
• Consider time and space complexity
• Think about edge cases

**4. Implementation Strategy:**
• Start with a simple solution that works
• Optimize later if needed
• Test with different inputs
• Handle error cases

**5. Common Problem-Solving Patterns:**
• Two pointers technique
• Sliding window
• Divide and conquer
• Dynamic programming

What specific problem are you trying to solve?`
    }

    // Technology and career advice
    if (input.includes("career") || input.includes("job") || input.includes("interview")) {
      return `💼 **Tech Career Advice:**

**🎯 Getting Started:**
• Build a strong portfolio with 3-5 projects
• Contribute to open source projects
• Create a professional LinkedIn profile
• Practice coding problems daily

**📝 Resume Tips:**
• Highlight projects with tech stack used
• Quantify achievements (improved performance by 40%)
• Include relevant certifications
• Keep it concise (1-2 pages max)

**🤝 Interview Preparation:**
• Practice coding problems on LeetCode/HackerRank
• Prepare for system design questions
• Know your projects inside out
• Practice explaining technical concepts simply

**🌟 Skill Development:**
• Learn in-demand technologies (React, Python, AWS)
• Build full-stack projects
• Understand databases and APIs
• Practice version control with Git

**📈 Career Growth:**
• Network with other developers
• Attend tech meetups and conferences
• Consider specializing in a domain (AI/ML, Web Dev)
• Keep learning new technologies

What specific career aspect would you like to discuss?`
    }

    // General technology questions
    if (input.includes("what is") || input.includes("explain") || input.includes("difference")) {
      if (input.includes("api") || input.includes("rest")) {
        return `🔗 **APIs Explained:**

**What is an API?**
Application Programming Interface - a way for different software to communicate.

**REST API Basics:**
• **GET** - Retrieve data
• **POST** - Create new data
• **PUT** - Update existing data
• **DELETE** - Remove data

**Example:**
\`\`\`
GET /api/users/123  # Get user with ID 123
POST /api/users     # Create new user
PUT /api/users/123  # Update user 123
DELETE /api/users/123  # Delete user 123
\`\`\`

**Status Codes:**
• 200 - Success
• 201 - Created
• 400 - Bad Request
• 404 - Not Found
• 500 - Server Error

Need help building an API?`
      }

      if (input.includes("database") || input.includes("sql")) {
        return `🗄️ **Database Fundamentals:**

**SQL Basics:**
\`\`\`sql
-- Create table
CREATE TABLE users (id INT PRIMARY KEY, name VARCHAR(100));

-- Insert data
INSERT INTO users (id, name) VALUES (1, 'John Doe');

-- Query data
SELECT * FROM users WHERE name LIKE 'John%';

-- Update data
UPDATE users SET name = 'Jane Doe' WHERE id = 1;

-- Delete data
DELETE FROM users WHERE id = 1;
\`\`\`

**Database Design Tips:**
• Use primary keys for unique identification
• Normalize data to reduce redundancy
• Create indexes for frequently queried columns
• Use foreign keys to maintain relationships

**Popular Databases:**
• **MySQL** - Reliable, widely used
• **PostgreSQL** - Advanced features, JSON support
• **MongoDB** - NoSQL, document-based
• **SQLite** - Lightweight, file-based

What database topic interests you?`
      }

      if (input.includes("what is java") || input.includes("explain java") || input.includes("java kya hai")) {
        return `☕ **Java Programming Language - Complete Guide:**

**What is Java?**
Java is a high-level, object-oriented programming language developed by Sun Microsystems (now Oracle) in 1995. Known for "Write Once, Run Anywhere" philosophy.

**🌟 Key Features:**
• **Platform Independent** - Runs on any device with JVM
• **Object-Oriented** - Everything is an object
• **Strongly Typed** - Variables must be declared with types
• **Robust** - Built-in exception handling
• **Secure** - Automatic memory management

**📚 Java Basics:**
\`\`\`java
// Variables and Data Types
String name = "Abbas";          // String
int age = 22;                   // Integer
double height = 5.8;            // Double
boolean isStudent = true;       // Boolean

// Arrays
String[] fruits = {"apple", "banana", "orange"};
int[] numbers = {1, 2, 3, 4, 5};

// Classes and Objects
class Person {
    String name;
    int age;

    Person(String name, int age) {
        this.name = name;
        this.age = age;
    }

    void greet() {
        System.out.println("Hello, " + name + "!");
    }
}

Person person = new Person("Abbas", 22);
person.greet();  // Outputs: Hello, Abbas!
\`\`\`

**🔄 Control Structures:**
\`\`\`java
// If-else statements
if (age >= 18) {
    System.out.println("Adult");
} else {
    System.out.println("Minor");
}

// Loops
for (String fruit : fruits) {
    System.out.println(fruit);
}

for (int i = 0; i < 5; i++) {
    System.out.println(i);  // Prints 0, 1, 2, 3, 4
}

// While loop
int count = 0;
while (count < 5) {
    System.out.println(count);
    count++;
}
\`\`\`

**⚙️ Methods:**
\`\`\`java
// Method definition
public String greet(String name) {
    return "Hello, " + name + "!";
}

public int addNumbers(int a, int b) {
    return a + b;
}

// Method call
String message = greet("Abbas");
int result = addNumbers(10, 20);
\`\`\`

**🎯 Why Choose Java?**
• **Platform Independence** - Write once, run anywhere
• **Strong Community** - Large ecosystem and support
• **Enterprise-grade** - Used in large-scale applications
• **Object-Oriented** - Encapsulation, inheritance, polymorphism
• **Secure** - Automatic memory management and robust exception handling

**💼 Career Opportunities:**
• Software Developer
• Android Developer
• Java EE Developer
• System Architect
• DevOps Engineer

**🚀 Getting Started:**
1. Install Java Development Kit (JDK) from oracle.com
2. Use IDE like IntelliJ IDEA or Eclipse
3. Start with basic syntax and variables
4. Practice on platforms like HackerRank
5. Build small projects to apply knowledge

**📖 Learning Path:**
Week 1-2: Basics (variables, loops, methods)
Week 3-4: Object-oriented programming
Week 5-6: Data structures (arrays, lists)
Week 7-8: Exception handling and debugging
Week 9-10: Libraries and frameworks (Spring, Hibernate)
Week 11-12: Build your first project

Want to learn more about any specific Java topic?`
      }
    }

    // Default responses with more variety
    const defaultResponses = [
      `I can help you with:

**👨‍💻 About Abbas:**
• His technical skills and projects
• Career journey and experience
• Contact information

**🔧 Programming Help:**
• Python, Django, JavaScript coding
• Debugging and problem-solving
• Machine Learning and AI concepts
• Database and API development

**💡 General Advice:**
• Career guidance and interview tips
• Learning programming from scratch
• Technology explanations
• Project ideas and implementation

**🌟 Real-world Solutions:**
• How to solve coding problems
• Best practices and patterns
• Technology comparisons
• Industry insights

What would you like to explore?`,

      `Hi! I'm here to help with both Abbas's portfolio information AND real-world programming questions!

**Ask me about:**
• Abbas's skills, projects, and experience
• Python/Django/JavaScript coding help
• Machine Learning and AI concepts
• Career advice and interview preparation
• Debugging tips and problem-solving
• Technology explanations and comparisons

**Example questions:**
• "How do I debug Python errors?"
• "Explain REST APIs"
• "Career advice for developers"
• "Help with Django models"
• "What is Abbas's experience?"

What can I help you with today? 🚀`,

      `I'm Abbas's AI assistant, but I can help with much more than just his portfolio!

**Portfolio Info:** Skills, projects, experience, contact details
**Programming Help:** Python, Django, JavaScript, ML/AI
**Problem Solving:** Debugging, algorithms, best practices
**Career Guidance:** Interview prep, skill development, job search
**Tech Concepts:** APIs, databases, web development

Try asking:
• "How to learn programming?"
• "Explain machine learning"
• "Help with Python loops"
• "What is Abbas's experience?"
• "Career advice for developers"

What interests you most? 💻✨`,
    ]

    return defaultResponses[Math.floor(Math.random() * defaultResponses.length)]
  }

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      type: "user",
      content: inputValue,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInputValue("")
    setIsTyping(true)

    // Simulate typing delay
    setTimeout(
      () => {
        const botResponse: Message = {
          id: (Date.now() + 1).toString(),
          type: "bot",
          content: generateResponse(inputValue),
          timestamp: new Date(),
        }
        setMessages((prev) => [...prev, botResponse])
        setIsTyping(false)
      },
      1000 + Math.random() * 1000,
    )
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSendMessage()
    }
  }

  const quickQuestions = [
    "What are Abbas's skills?",
    "Tell me about his projects",
    "His work experience?",
    "Help with Python code",
    "How to debug errors?",
    "Career advice for developers",
    "Explain machine learning",
    "Django development tips",
    "How to learn programming?",
    "What is REST API?",
    "What is Java?",
  ]

  return (
    <>
      {/* Floating Chat Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50"
          >
            <Button
              onClick={() => setIsOpen(true)}
              className="h-12 w-12 rounded-full bg-[#c4f56b] shadow-lg transition-all duration-300 hover:bg-[#d5fa91] hover:shadow-xl sm:h-14 sm:w-14"
            >
              <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6" />
            </Button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ scale: 0, opacity: 0, y: 100 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0, opacity: 0, y: 100 }}
            className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 w-[calc(100vw-2rem)] max-w-sm sm:w-96 sm:max-w-[calc(100vw-2rem)]"
          >
            <Card className="shadow-2xl border-0 overflow-hidden">
              <CardHeader className="bg-[#c4f56b] p-3 text-[#141810] sm:p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 sm:gap-3">
                    <div className="w-6 h-6 sm:w-8 sm:h-8 bg-white/20 rounded-full flex items-center justify-center">
                      <Bot className="w-3 h-3 sm:w-4 sm:h-4" />
                    </div>
                    <div>
                      <CardTitle className="text-xs sm:text-sm font-semibold">Abbas AI Assistant</CardTitle>
                      <p className="text-xs opacity-90 hidden sm:block">Ask me anything about Abbas!</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 sm:gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setIsMinimized(!isMinimized)}
                      className="text-[#141810] hover:bg-black/10 p-1 h-auto"
                    >
                      {isMinimized ? (
                        <Maximize2 className="w-3 h-3 sm:w-4 sm:h-4" />
                      ) : (
                        <Minimize2 className="w-3 h-3 sm:w-4 sm:h-4" />
                      )}
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setIsOpen(false)}
                      className="text-[#141810] hover:bg-black/10 p-1 h-auto"
                    >
                      <X className="w-3 h-3 sm:w-4 sm:h-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>

              <AnimatePresence>
                {!isMinimized && (
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: "auto" }}
                    exit={{ height: 0 }}
                    className="overflow-hidden"
                  >
                    <CardContent className="p-0">
                      {/* Messages */}
                      <div className="h-64 sm:h-80 overflow-y-auto p-3 sm:p-4 space-y-3 sm:space-y-4">
                        {messages.map((message) => (
                          <div
                            key={message.id}
                            className={`flex ${message.type === "user" ? "justify-end" : "justify-start"}`}
                          >
                            <div
                              className={`max-w-[85%] sm:max-w-[80%] p-2 sm:p-3 rounded-lg ${
                                message.type === "user"
                                  ? "bg-[#c4f56b] text-[#141810]"
                                  : "bg-[#20251f] text-[#e7ebdf]"
                              }`}
                            >
                              <div className="flex items-start gap-1 sm:gap-2">
                                {message.type === "bot" && (
                                  <Bot className="w-3 h-3 sm:w-4 sm:h-4 mt-0.5 flex-shrink-0 text-[#c4f56b]" />
                                )}
                                {message.type === "user" && (
                                  <User className="w-3 h-3 sm:w-4 sm:h-4 mt-0.5 flex-shrink-0" />
                                )}
                                <div className="text-xs sm:text-sm whitespace-pre-line">{message.content}</div>
                              </div>
                            </div>
                          </div>
                        ))}

                        {isTyping && (
                          <div className="flex justify-start">
                            <div className="rounded-lg bg-[#20251f] p-2 sm:p-3">
                              <div className="flex items-center gap-1 sm:gap-2">
                                <Bot className="w-3 h-3 sm:w-4 sm:h-4 text-[#c4f56b]" />
                                <div className="flex gap-1">
                                  <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-slate-400 rounded-full animate-bounce"></div>
                                  <div
                                    className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-slate-400 rounded-full animate-bounce"
                                    style={{ animationDelay: "0.1s" }}
                                  ></div>
                                  <div
                                    className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-slate-400 rounded-full animate-bounce"
                                    style={{ animationDelay: "0.2s" }}
                                  ></div>
                                </div>
                              </div>
                            </div>
                          </div>
                        )}
                        <div ref={messagesEndRef} />
                      </div>

                      {/* Quick Questions */}
                      {messages.length === 1 && (
                        <div className="border-t border-[#2b3129] bg-[#171b17] p-3 sm:p-4">
                          <p className="text-xs text-muted-foreground mb-2">Quick questions:</p>
                          <div className="flex flex-wrap gap-1">
                            {quickQuestions.map((question, index) => (
                              <Badge
                                key={index}
                                variant="secondary"
                                className="cursor-pointer text-xs hover:bg-[#c4f56b]/10"
                                onClick={() => setInputValue(question)}
                              >
                                {question}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Input */}
                      <div className="p-3 sm:p-4 border-t">
                        <div className="flex gap-2">
                          <Input
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            onKeyPress={handleKeyPress}
                            placeholder="Ask about Abbas..."
                            className="flex-1 text-xs sm:text-sm"
                          />
                          <Button
                            onClick={handleSendMessage}
                            disabled={!inputValue.trim() || isTyping}
                            className="bg-[#c4f56b] p-2 hover:bg-[#d5fa91] sm:p-3"
                          >
                            <Send className="w-3 h-3 sm:w-4 sm:h-4" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </motion.div>
                )}
              </AnimatePresence>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
