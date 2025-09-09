// Mobile Menu Toggle
const mobileMenuToggle = document.getElementById("mobileMenuToggle")
const mobileMenuOverlay = document.getElementById("mobileMenuOverlay")

mobileMenuToggle.addEventListener("click", () => {
  mobileMenuOverlay.classList.toggle("active")

  // Animate hamburger menu
  const spans = mobileMenuToggle.querySelectorAll("span")
  if (mobileMenuOverlay.classList.contains("active")) {
    spans[0].style.transform = "rotate(45deg) translate(5px, 5px)"
    spans[1].style.opacity = "0"
    spans[2].style.transform = "rotate(-45deg) translate(7px, -6px)"
  } else {
    spans[0].style.transform = "none"
    spans[1].style.opacity = "1"
    spans[2].style.transform = "none"
  }
})

// Close mobile menu when clicking on links
const mobileMenuLinks = document.querySelectorAll(".mobile-menu-content a")
mobileMenuLinks.forEach((link) => {
  link.addEventListener("click", () => {
    mobileMenuOverlay.classList.remove("active")
    const spans = mobileMenuToggle.querySelectorAll("span")
    spans[0].style.transform = "none"
    spans[1].style.opacity = "1"
    spans[2].style.transform = "none"
  })
})

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))
    if (target) {
      const headerHeight = document.querySelector(".header").offsetHeight
      const targetPosition = target.offsetTop - headerHeight

      window.scrollTo({
        top: targetPosition,
        behavior: "smooth",
      })
    }
  })
})

// Header scroll effect
let lastScrollTop = 0
const header = document.getElementById("header")

window.addEventListener("scroll", () => {
  const scrollTop = window.pageYOffset || document.documentElement.scrollTop

  if (scrollTop > 100) {
    header.style.background = "rgba(11, 18, 32, 0.98)"
    header.style.boxShadow = "var(--shadow)"
  } else {
    header.style.background = "rgba(11, 18, 32, 0.95)"
    header.style.boxShadow = "none"
  }

  lastScrollTop = scrollTop
})

// FAQ Accordion
const faqQuestions = document.querySelectorAll(".faq-question")

faqQuestions.forEach((question) => {
  question.addEventListener("click", () => {
    const faqItem = question.parentElement
    const isActive = faqItem.classList.contains("active")

    // Close all FAQ items
    document.querySelectorAll(".faq-item").forEach((item) => {
      item.classList.remove("active")
    })

    // Open clicked item if it wasn't active
    if (!isActive) {
      faqItem.classList.add("active")
    }
  })
})

// Scroll reveal animation
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("active")
    }
  })
}, observerOptions)

// Add reveal class to elements and observe them
document.addEventListener("DOMContentLoaded", () => {
  const revealElements = document.querySelectorAll(".service-card, .step, .project-card, .review-card, .faq-item")

  revealElements.forEach((el) => {
    el.classList.add("reveal")
    observer.observe(el)
  })
})

// Contact form handling
const contactForm = document.getElementById("contactForm")

contactForm.addEventListener("submit", (e) => {
  e.preventDefault()

  // Get form data
  const formData = new FormData(contactForm)
  const data = Object.fromEntries(formData)

  // Simple validation
  if (!data.name || !data.phone || !data.damage) {
    alert("Vul alle verplichte velden in.")
    return
  }

  // Simulate form submission
  const submitButton = contactForm.querySelector('button[type="submit"]')
  const originalText = submitButton.textContent

  submitButton.textContent = "Verzenden..."
  submitButton.disabled = true

  // Simulate API call
  setTimeout(() => {
    alert("Bedankt voor uw aanvraag! We nemen binnen 24 uur contact met u op.")
    contactForm.reset()
    submitButton.textContent = originalText
    submitButton.disabled = false
  }, 1500)
})

// Add some subtle parallax effect to hero background
window.addEventListener("scroll", () => {
  const scrolled = window.pageYOffset
  const heroBackground = document.querySelector(".hero-bg")

  if (heroBackground && scrolled < window.innerHeight) {
    heroBackground.style.transform = `translateY(${scrolled * 0.5}px)`
  }
})

// Add loading animation to page
window.addEventListener("load", () => {
  document.body.classList.add("loaded")

  // Animate hero content
  const heroContent = document.querySelector(".hero-content")
  if (heroContent) {
    heroContent.classList.add("fade-in-up")
  }
})

// Phone number formatting for Dutch numbers
const phoneInput = document.getElementById("phone")
if (phoneInput) {
  phoneInput.addEventListener("input", (e) => {
    let value = e.target.value.replace(/\D/g, "")

    // Format Dutch phone numbers
    if (value.startsWith("31")) {
      value = "+" + value
    } else if (value.startsWith("06") || value.startsWith("020") || value.startsWith("030")) {
      // Keep as is for Dutch mobile/landline
    }

    e.target.value = value
  })
}

// Add subtle hover effects to cards
document.querySelectorAll(".service-card, .project-card, .review-card").forEach((card) => {
  card.addEventListener("mouseenter", () => {
    card.style.transform = "translateY(-4px) scale(1.02)"
  })

  card.addEventListener("mouseleave", () => {
    card.style.transform = "translateY(0) scale(1)"
  })
})

// Emergency contact highlight
const emergencyButtons = document.querySelectorAll('a[href^="tel:"]')
emergencyButtons.forEach((button) => {
  button.addEventListener("click", () => {
    // Add a subtle flash effect to indicate the call is being made
    button.style.background = "var(--success)"
    setTimeout(() => {
      button.style.background = ""
    }, 200)
  })
})
