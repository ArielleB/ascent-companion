# System Architecture

Ascent Companion is built as a modern AI-powered SaaS application using Next.js, Supabase, and OpenAI.

The architecture emphasizes secure authentication, modular services, and Retrieval-Augmented Generation (RAG) over trusted public resources.

---

## High-Level Architecture

The diagram below illustrates the planned MVP architecture and serves as the foundation for future platform capabilities as Ascent Companion evolves.

```mermaid
flowchart TD

    U[User]

    FE["Next.js 15 Frontend"]

    AUTH["Supabase Authentication"]

    API["Next.js API Routes"]

    OPENAI["OpenAI Responses API"]

    DB["Supabase PostgreSQL"]

    VECTOR["pgvector"]

    CAREER["Career Coach"]

    RESOURCES["Resource Library"]

    SOURCES["Trusted Sources<br/>NIH • PubMed • FDA"]

    U --> FE

    FE --> AUTH

    FE --> API

    API --> OPENAI

    API --> DB

    API --> CAREER

    API --> RESOURCES

    DB --> VECTOR

    RESOURCES --> SOURCES
```

---

## Design Goals

- Secure authentication
- AI-assisted guidance
- Modular feature architecture
- Production-ready deployment
- Retrieval-Augmented Generation (RAG)
- Trusted public information
- Scalable SaaS foundation

---

## Future Enhancements

- Mentor matching
- Community platform
- Personalized recommendations
- Healthcare navigation workflows
- AI memory
