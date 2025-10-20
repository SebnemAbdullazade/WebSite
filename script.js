document.addEventListener("DOMContentLoaded", () => {
    // Mobile Menu Toggle
    const menuIcon = document.querySelector(".menu-icon")
    const navLinks = document.querySelector(".nav-links")
  
    if (menuIcon) {
      menuIcon.addEventListener("click", () => {
        navLinks.classList.toggle("active")
      })
    }
  
    // Room Slider
    const roomSlider = document.querySelector(".room-slider")
    const prevRoomBtn = document.getElementById("prev-room")
    const nextRoomBtn = document.getElementById("next-room")
  
    if (roomSlider && prevRoomBtn && nextRoomBtn) {
      prevRoomBtn.addEventListener("click", () => {
        roomSlider.scrollBy({ left: -380, behavior: "smooth" })
      })
  
      nextRoomBtn.addEventListener("click", () => {
        roomSlider.scrollBy({ left: 380, behavior: "smooth" })
      })
    }
  
    // Testimonial Slider
    const testimonialSlider = document.querySelector(".testimonial-slider")
    const prevTestimonialBtn = document.getElementById("prev-testimonial")
    const nextTestimonialBtn = document.getElementById("next-testimonial")
  
    if (testimonialSlider && prevTestimonialBtn && nextTestimonialBtn) {
      prevTestimonialBtn.addEventListener("click", () => {
        testimonialSlider.scrollBy({ left: -380, behavior: "smooth" })
      })
  
      nextTestimonialBtn.addEventListener("click", () => {
        testimonialSlider.scrollBy({ left: 380, behavior: "smooth" })
      })
    }
  
    // Room Thumbnails
    const thumbnails = document.querySelectorAll(".thumbnail")
  
    thumbnails.forEach((thumbnail) => {
      thumbnail.addEventListener("click", function () {
        const mainImage = this.parentElement.previousElementSibling.querySelector("img")
        const thumbnailSrc = this.src
        const mainSrc = mainImage.src
  
        // Swap images
        mainImage.src = thumbnailSrc
        this.src = mainSrc
      })
    })
  
    // Gallery Filter
    const filterBtns = document.querySelectorAll(".filter-btn")
    const galleryItems = document.querySelectorAll(".gallery-item")
  
    if (filterBtns.length > 0 && galleryItems.length > 0) {
      filterBtns.forEach((btn) => {
        btn.addEventListener("click", function () {
          // Remove active class from all buttons
          filterBtns.forEach((btn) => btn.classList.remove("active"))
  
          // Add active class to clicked button
          this.classList.add("active")
  
          const filter = this.getAttribute("data-filter")
  
          galleryItems.forEach((item) => {
            if (filter === "all" || item.getAttribute("data-category") === filter) {
              item.style.display = "block"
            } else {
              item.style.display = "none"
            }
          })
        })
      })
    }
  
    // Lightbox
    const viewFullBtns = document.querySelectorAll(".view-full")
    const lightbox = document.getElementById("lightbox")
    const lightboxImg = document.getElementById("lightbox-img")
    const lightboxTitle = document.getElementById("lightbox-title")
    const lightboxDesc = document.getElementById("lightbox-desc")
    const closeLightbox = document.querySelector(".close-lightbox")
    const prevLightbox = document.querySelector(".lightbox-nav.prev")
    const nextLightbox = document.querySelector(".lightbox-nav.next")
  
    if (viewFullBtns.length > 0 && lightbox) {
      let currentIndex = 0
      const visibleItems = []
  
      // Function to update lightbox content
      function updateLightbox(index) {
        const item = visibleItems[index]
        const img = item.querySelector("img")
        const title = item.querySelector(".overlay-content h3").textContent
        const desc = item.querySelector(".overlay-content p").textContent
  
        lightboxImg.src = img.src
        lightboxTitle.textContent = title
        lightboxDesc.textContent = desc
        currentIndex = index
      }
  
      viewFullBtns.forEach((btn) => {
        btn.addEventListener("click", function () {
          // Get all currently visible gallery items
          visibleItems.length = 0
          galleryItems.forEach((item) => {
            if (item.style.display !== "none") {
              visibleItems.push(item)
            }
          })
  
          // Find index of clicked item
          const clickedItem = this.closest(".gallery-item")
          const index = visibleItems.indexOf(clickedItem)
  
          // Update lightbox and show it
          updateLightbox(index)
          lightbox.style.display = "block"
          document.body.style.overflow = "hidden"
        })
      })
  
      // Close lightbox
      closeLightbox.addEventListener("click", () => {
        lightbox.style.display = "none"
        document.body.style.overflow = "auto"
      })
  
      // Navigate through lightbox
      prevLightbox.addEventListener("click", () => {
        let newIndex = currentIndex - 1
        if (newIndex < 0) newIndex = visibleItems.length - 1
        updateLightbox(newIndex)
      })
  
      nextLightbox.addEventListener("click", () => {
        let newIndex = currentIndex + 1
        if (newIndex >= visibleItems.length) newIndex = 0
        updateLightbox(newIndex)
      })
  
      // Close lightbox with escape key
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && lightbox.style.display === "block") {
          lightbox.style.display = "none"
          document.body.style.overflow = "auto"
        }
      })
    }
  
    // FAQ Accordion
    const faqItems = document.querySelectorAll(".faq-item")
  
    if (faqItems.length > 0) {
      faqItems.forEach((item) => {
        const question = item.querySelector(".faq-question")
  
        question.addEventListener("click", () => {
          item.classList.toggle("active")
        })
      })
    }
  
    // Contact Form Submission
    const contactForm = document.getElementById("contactForm")
    const formSuccess = document.getElementById("formSuccess")
  
    if (contactForm && formSuccess) {
      contactForm.addEventListener("submit", (e) => {
        e.preventDefault()
  
        // Simulate form submission
        setTimeout(() => {
          contactForm.style.display = "none"
          formSuccess.style.display = "block"
        }, 1000)
      })
    }
  
    // Booking Form Submission
    const bookingForm = document.getElementById("bookingForm")
    const bookingSuccess = document.getElementById("bookingSuccess")
    const summaryContent = document.getElementById("summary-content")
    const roomTypeSelect = document.getElementById("room-type")
    const checkInDate = document.getElementById("check-in")
    const checkOutDate = document.getElementById("check-out")
    const adultsSelect = document.getElementById("adults")
  
    if (bookingForm && bookingSuccess && summaryContent) {
      // Update booking summary when inputs change
      const updateSummary = () => {
        if (checkInDate.value && checkOutDate.value && roomTypeSelect.value) {
          // Calculate number of nights
          const checkIn = new Date(checkInDate.value)
          const checkOut = new Date(checkOutDate.value)
          const nights = Math.round((checkOut - checkIn) / (1000 * 60 * 60 * 24))
  
          if (nights > 0) {
            // Get room price based on selection
            let pricePerNight = 0
            let roomName = ""
  
            switch (roomTypeSelect.value) {
              case "standard":
                pricePerNight = 149
                roomName = "Standard Room"
                break
              case "deluxe":
                pricePerNight = 199
                roomName = "Deluxe Room"
                break
              case "executive":
                pricePerNight = 349
                roomName = "Executive Suite"
                break
              case "presidential":
                pricePerNight = 599
                roomName = "Presidential Suite"
                break
            }
  
            const totalPrice = pricePerNight * nights
  
            // Format dates
            const checkInFormatted = checkIn.toLocaleDateString("en-US", {
              weekday: "short",
              month: "short",
              day: "numeric",
              year: "numeric",
            })
            const checkOutFormatted = checkOut.toLocaleDateString("en-US", {
              weekday: "short",
              month: "short",
              day: "numeric",
              year: "numeric",
            })
  
            // Update summary
            summaryContent.innerHTML = `
                          <div class="summary-item">
                              <span>Room Type:</span>
                              <span>${roomName}</span>
                          </div>
                          <div class="summary-item">
                              <span>Check-in:</span>
                              <span>${checkInFormatted}</span>
                          </div>
                          <div class="summary-item">
                              <span>Check-out:</span>
                              <span>${checkOutFormatted}</span>
                          </div>
                          <div class="summary-item">
                              <span>Guests:</span>
                              <span>${adultsSelect.value} Adults</span>
                          </div>
                          <div class="summary-item">
                              <span>Nights:</span>
                              <span>${nights}</span>
                          </div>
                          <div class="summary-item">
                              <span>Price per night:</span>
                              <span>$${pricePerNight}</span>
                          </div>
                          <div class="summary-item total">
                              <span>Total:</span>
                              <span>$${totalPrice}</span>
                          </div>
                      `
          }
        }
      }
  
      // Add event listeners to form inputs
      if (roomTypeSelect && checkInDate && checkOutDate && adultsSelect) {
        roomTypeSelect.addEventListener("change", updateSummary)
        checkInDate.addEventListener("change", updateSummary)
        checkOutDate.addEventListener("change", updateSummary)
        adultsSelect.addEventListener("change", updateSummary)
      }
  
      // Form submission
      bookingForm.addEventListener("submit", (e) => {
        e.preventDefault()
  
        // Generate random reservation number
        const reservationNumber = "LH" + Math.floor(10000 + Math.random() * 90000)
        document.getElementById("reservationNumber").textContent = reservationNumber
  
        // Simulate form submission
        setTimeout(() => {
          bookingForm.style.display = "none"
          bookingSuccess.style.display = "block"
        }, 1000)
      })
    }
  
    // Set minimum dates for booking form
    if (checkInDate && checkOutDate) {
      // Set min date to today
      const today = new Date()
      const tomorrow = new Date(today)
      tomorrow.setDate(tomorrow.getDate() + 1)
  
      const formatDate = (date) => {
        const year = date.getFullYear()
        const month = String(date.getMonth() + 1).padStart(2, "0")
        const day = String(date.getDate()).padStart(2, "0")
        return `${year}-${month}-${day}`
      }
  
      checkInDate.min = formatDate(today)
      checkOutDate.min = formatDate(tomorrow)
  
      // Update checkout min date when checkin changes
      checkInDate.addEventListener("change", function () {
        if (this.value) {
          const nextDay = new Date(this.value)
          nextDay.setDate(nextDay.getDate() + 1)
          checkOutDate.min = formatDate(nextDay)
  
          // If current checkout date is before new min, update it
          if (new Date(checkOutDate.value) <= new Date(this.value)) {
            checkOutDate.value = formatDate(nextDay)
          }
  
          updateSummary()
        }
      })
    }
  
    // Pre-fill room type from URL parameter
    const urlParams = new URLSearchParams(window.location.search)
    const roomParam = urlParams.get("room")
  
    if (roomParam && roomTypeSelect) {
      roomTypeSelect.value = roomParam
      // Trigger change event to update summary
      const event = new Event("change")
      roomTypeSelect.dispatchEvent(event)
    }
  })
  