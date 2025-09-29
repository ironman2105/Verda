// Blog posts data with medium length content
    const blogPosts = {
      1: {
        title: "Delivery is reschedule for the next available time slot.",
        image:
          "https://storage.googleapis.com/a1aa/image/54f0937b-8e6b-45a5-30e5-bbcd6686cd71.jpg",
        content:
          `Delivery delays can disrupt the entire agricultural supply chain, affecting crop freshness and customer satisfaction. This post explores common causes of delivery rescheduling such as weather conditions, logistical challenges, and supply shortages. We also discuss practical solutions including improved route planning, real-time tracking, and better communication between suppliers and customers. By adopting these strategies, farms and distributors can minimize disruptions, reduce waste, and maintain trust with their clients.`,
      },
      2: {
        title: "Sustainable farming practices for a better future.",
        image:
          "https://storage.googleapis.com/a1aa/image/2c24c1d1-2668-431d-6e9c-11f0cafd86d9.jpg",
        content:
          `Sustainable farming is essential for preserving natural resources and ensuring food security for future generations. This article covers key techniques such as crop rotation, which helps maintain soil fertility; organic fertilization, which reduces chemical runoff; and water conservation methods like drip irrigation. We also highlight the benefits of integrated pest management and agroforestry. Implementing these practices not only improves crop yields but also protects biodiversity and reduces the environmental footprint of agriculture.`,
      },
      3: {
        title: "Innovations in greenhouse technology.",
        image:
          "https://storage.googleapis.com/a1aa/image/4f8462ca-fff8-4886-2dae-5896fec28ce9.jpg",
        content:
          `Greenhouse technology has evolved significantly, enabling farmers to optimize growing conditions and increase productivity. This post explores innovations such as automated climate control systems that regulate temperature and humidity, energy-efficient LED lighting that promotes photosynthesis while reducing power consumption, and integrated pest management systems that minimize chemical use. These advancements help farmers extend growing seasons, improve crop quality, and reduce environmental impact, making greenhouse farming more sustainable and profitable.`,
      },
      4: {
        title: "Natural pest control methods.",
        image:
          "https://storage.googleapis.com/a1aa/image/258e8e7e-bb12-48b9-1b89-ae8c74fcced0.jpg",
        content:
          `Chemical pesticides can harm the environment, beneficial insects, and human health. This article discusses natural pest control methods that offer safer alternatives. Techniques include introducing beneficial insects like ladybugs and predatory mites, using crop diversification to disrupt pest cycles, and applying organic sprays made from neem oil or garlic. We also cover cultural practices such as crop rotation and sanitation to reduce pest habitats. Adopting these methods helps maintain ecological balance and supports sustainable agriculture.`,
      },
      5: {
        title: "Efficient machinery for modern farming.",
        image:
          "https://storage.googleapis.com/a1aa/image/5f5ae30c-670e-47cc-dd83-af8d4746bce2.jpg",
        content:
          `Modern machinery plays a crucial role in increasing farm productivity and reducing labor costs. This post reviews the latest tractors equipped with GPS guidance, harvesters with automated sorting, and precision farming equipment that applies fertilizers and pesticides only where needed. We discuss how these technologies improve efficiency, reduce waste, and enable farmers to manage larger areas with fewer resources. Investing in efficient machinery is key to meeting the growing demand for food sustainably.`,
      },
      6: {
        title: "Soil health and its importance.",
        image:
          "https://storage.googleapis.com/a1aa/image/3521252f-ffb0-4adf-ece5-627d816e83fe.jpg",
        content:
          `Healthy soil is the foundation of productive farming. This article explains soil composition, including minerals, organic matter, and microorganisms that support plant growth. We discuss the role of microbes in nutrient cycling and disease suppression. Best practices for maintaining soil health include minimizing tillage, adding organic amendments like compost, and planting cover crops. Maintaining soil structure and fertility ensures long-term farm success and resilience against climate change.`,
      },
      7: {
        title: "The role of drones in precision agriculture.",
        image:
          "https://storage.googleapis.com/a1aa/image/7a8f9b3c-3f4a-4d2a-9f3e-1a2b3c4d5e6f.jpg",
        content:
          `Drones have revolutionized precision agriculture by providing real-time data on crop health, soil conditions, and irrigation needs. This post explores how farmers use drones equipped with multispectral cameras to detect nutrient deficiencies and pest infestations early. We also discuss drone applications in planting, spraying, and mapping fields. By leveraging drone technology, farmers can make informed decisions, reduce input costs, and increase yields while minimizing environmental impact.`,
      },
      8: {
        title: "Renewable energy solutions for farms.",
        image:
          "https://storage.googleapis.com/a1aa/image/solar-farm-panels.jpg",
        content:
          `Adopting renewable energy sources like solar and wind power helps farms reduce operating costs and carbon footprint. This article discusses the installation process, financial incentives, and benefits of renewable energy systems on agricultural properties. We highlight case studies of farms successfully integrating solar panels and wind turbines to power irrigation pumps, greenhouses, and processing facilities. Transitioning to renewable energy supports sustainable farming and energy independence.`,
      },
      9: {
        title: "Water conservation techniques in agriculture.",
        image:
          "https://storage.googleapis.com/a1aa/image/water-conservation-farm.jpg",
        content:
          `Water scarcity is a growing concern for farmers worldwide. This post covers effective water conservation techniques such as drip irrigation, rainwater harvesting, and soil moisture monitoring. We explain how these methods reduce water waste, improve crop yields, and lower costs. Implementing water-efficient practices is essential for sustainable agriculture and adapting to climate change.`,
      },
      10: {
        title: "The benefits of organic farming.",
        image:
          "https://storage.googleapis.com/a1aa/image/organic-farming-field.jpg",
        content:
          `Organic farming avoids synthetic chemicals and emphasizes natural processes to maintain soil fertility and control pests. This article explores the environmental and health benefits of organic farming, including improved biodiversity, reduced pollution, and healthier food products. We also discuss certification processes and market trends supporting organic agriculture.`,
      },
    };

    const blogList = document.getElementById("blog-list");
    const blogDetail = document.getElementById("blog-detail");
    const content = document.getElementById("content");
    const backBtn = document.getElementById("backBtn");
    const detailTitle = document.getElementById("detailTitle");
    const detailImage = document.getElementById("detailImage");
    const detailContent = document.getElementById("detailContent");

    // Function to show blog detail with animation
    function showBlogDetail(id) {
      const post = blogPosts[id];
      if (!post) return;

      // Set content
      detailTitle.textContent = post.title;
      detailImage.src = post.image;
      detailImage.alt = post.title;
      detailContent.textContent = post.content;

      // Animate transition
      blogList.classList.add("fade-enter");
      blogList.classList.remove("fade-enter-active");
      setTimeout(() => {
        blogList.classList.add("hidden");
        blogDetail.classList.remove("hidden");
        blogDetail.classList.add("fade-enter-active");
        content.classList.remove("opacity-0", "translate-y-5");
      }, 300);
    }

    // Function to go back to blog list with animation
    function showBlogList() {
      blogDetail.classList.remove("fade-enter-active");
      blogDetail.classList.add("fade-enter");
      setTimeout(() => {
        blogDetail.classList.add("hidden");
        blogList.classList.remove("hidden");
        blogList.classList.add("fade-enter-active");
      }, 300);
    }

    // Attach click events to blog posts
    document.querySelectorAll("#blog-list article").forEach((article) => {
      article.addEventListener("click", () => {
        const id = article.getAttribute("data-id");
        showBlogDetail(id);
      });
    });

    backBtn.addEventListener("click", () => {
      showBlogList();
    });

    // On page load, fade in content
    window.addEventListener("load", () => {
      content.classList.remove("opacity-0", "translate-y-5");
    });


    document.addEventListener('DOMContentLoaded', function () {
        const mobileMenuButton = document.getElementById('mobile-menu-button');
        const closeMenuButton = document.getElementById('close-menu-button');
        const mobileMenu = document.getElementById('mobile-menu');

        mobileMenuButton.addEventListener('click', function () {
            mobileMenu.classList.remove('hidden');
            document.body.style.overflow = 'hidden'; // Disable scrolling
        });

        closeMenuButton.addEventListener('click', function () {
            mobileMenu.classList.add('hidden');
            document.body.style.overflow = ''; // Enable scrolling
        });

        // Close menu when a link is clicked
        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.add('hidden');
                document.body.style.overflow = '';
            });
        });
    });
