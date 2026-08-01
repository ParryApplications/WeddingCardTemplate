# Mobile-Only Architecture Diagram

## System Architecture Overview

```mermaid
graph TB
    subgraph "User Access"
        A[User Opens Link]
    end
    
    subgraph "Device Detection"
        B{Screen Width?}
        B -->|≤ 768px| C[Mobile Experience]
        B -->|> 768px| D[Desktop Redirect]
    end
    
    subgraph "Mobile Experience Flow"
        C --> E[PIN Modal]
        E -->|Valid PIN| F[Load Guest Data]
        E -->|Invalid PIN| E
        F --> G[Render Wedding Card]
        G --> H[Page Navigation]
        H --> I[RSVP Actions]
    end
    
    subgraph "Desktop Redirect"
        D --> J[Show Message]
        J --> K[Display URL]
        K --> L[User Copies to Mobile]
    end
    
    A --> B
    
    style C fill:#50C878
    style D fill:#D4AF37
    style G fill:#800020,color:#fff
```

## Component Architecture

```mermaid
graph LR
    subgraph "HTML Layer"
        A1[index.html]
        A2[PIN Modal]
        A3[5 Page Cards]
        A4[Navigation Controls]
        A5[Floating Buttons]
    end
    
    subgraph "CSS Layer"
        B1[Base Styles]
        B2[Mobile Breakpoint ≤768px]
        B3[Small Mobile ≤480px]
        B4[Desktop Redirect >768px]
    end
    
    subgraph "JavaScript Layer"
        C1[App State]
        C2[Guest Data]
        C3[Page Navigation]
        C4[Touch Gestures]
        C5[RSVP Functions]
    end
    
    A1 --> B1
    B1 --> B2
    B2 --> B3
    B1 --> B4
    
    A1 --> C1
    C1 --> C2
    C1 --> C3
    C3 --> C4
    C3 --> C5
    
    style B2 fill:#50C878
    style B4 fill:#D4AF37
    style C3 fill:#800020,color:#fff
```

## Data Flow Architecture

```mermaid
sequenceDiagram
    participant U as User
    participant B as Browser
    participant P as PIN Modal
    participant D as Guest Data
    participant N as Navigation
    participant R as RSVP
    
    U->>B: Opens Wedding Card URL
    B->>B: Check Screen Width
    
    alt Mobile Device (≤768px)
        B->>P: Show PIN Modal
        U->>P: Enter PIN
        P->>D: Validate PIN
        
        alt Valid PIN
            D->>D: Load Guest Data
            D->>B: Render Personalized Card
            B->>N: Initialize Page 1
            U->>N: Navigate Pages
            N->>N: Update Active Page
            U->>R: Click RSVP
            R->>B: Open WhatsApp/Email
        else Invalid PIN
            P->>P: Show Error
            P->>U: Request Valid PIN
        end
    else Desktop/Tablet (>768px)
        B->>B: Show Redirect Message
        B->>U: Display "Use Mobile Device"
    end
```

## Page Navigation Flow

```mermaid
stateDiagram-v2
    [*] --> Page1_Cover
    
    Page1_Cover --> Page2_Greeting: Next/Swipe
    Page2_Greeting --> Page1_Cover: Prev/Swipe
    
    Page2_Greeting --> Page3_Story: Next/Swipe
    Page3_Story --> Page2_Greeting: Prev/Swipe
    
    Page3_Story --> Page4_Events: Next/Swipe
    Page4_Events --> Page3_Story: Prev/Swipe
    
    Page4_Events --> Page5_RSVP: Next/Swipe
    Page5_RSVP --> Page4_Events: Prev/Swipe
    
    Page5_RSVP --> [*]: Complete
    
    note right of Page1_Cover
        Cover Page
        - Om Symbol
        - Couple Names
        - Wedding Dates
    end note
    
    note right of Page2_Greeting
        Greeting Page
        - Personalized Message
        - Guest Name
        - Parents Info
    end note
    
    note right of Page3_Story
        Story Page
        - Couple Photos
        - Love Story
        - Family Details
    end note
    
    note right of Page4_Events
        Events Page
        - Haldi & Mehendi
        - Sangeet Night
        - Wedding Ceremony
        - Reception
    end note
    
    note right of Page5_RSVP
        RSVP Page
        - Dress Code
        - VIP Badge (if applicable)
        - WhatsApp RSVP
        - Email RSVP
    end note
```

## CSS Architecture Layers

```mermaid
graph TD
    subgraph "CSS Structure - Mobile-Only"
        A[Root Variables] --> B[Reset & Base Styles]
        B --> C[Component Styles]
        C --> D[Mobile Breakpoint ≤768px]
        D --> E[Small Mobile ≤480px]
        B --> F[Desktop Redirect >768px]
        C --> G[Print Styles]
        C --> H[Accessibility]
    end
    
    subgraph "Removed in Mobile-Only"
        I[3D Transforms]
        J[Desktop Media Query]
        K[Tablet Breakpoint]
        L[Perspective Properties]
    end
    
    style D fill:#50C878
    style F fill:#D4AF37
    style I fill:#ff6b6b,color:#fff
    style J fill:#ff6b6b,color:#fff
    style K fill:#ff6b6b,color:#fff
    style L fill:#ff6b6b,color:#fff
```

## JavaScript Module Structure

```mermaid
graph TB
    subgraph "Core Modules"
        A[App State Management]
        B[DOM References]
        C[Guest Data Store]
    end
    
    subgraph "Navigation Module"
        D[showMobilePage]
        E[nextPage]
        F[prevPage]
        G[updatePageDisplay]
    end
    
    subgraph "Interaction Modules"
        H[Touch Gestures]
        I[Keyboard Navigation]
        J[Button Clicks]
    end
    
    subgraph "Feature Modules"
        K[PIN Authentication]
        L[Dynamic Content]
        M[RSVP Functions]
        N[Audio Control]
    end
    
    subgraph "Removed Modules"
        O[flipToPage - DELETED]
        P[isMobileView - DELETED]
        Q[Desktop Display Logic - DELETED]
    end
    
    A --> D
    B --> D
    C --> L
    
    D --> E
    D --> F
    E --> G
    F --> G
    
    H --> E
    H --> F
    I --> E
    I --> F
    J --> E
    J --> F
    
    K --> L
    L --> G
    
    style D fill:#50C878
    style O fill:#ff6b6b,color:#fff
    style P fill:#ff6b6b,color:#fff
    style Q fill:#ff6b6b,color:#fff
```

## Mobile Screen Size Support

```mermaid
graph LR
    subgraph "Supported Mobile Devices"
        A[320px - Small Mobile]
        B[375px - Standard Mobile]
        C[414px - Large Mobile]
        D[768px - Phablet/Tablet Portrait]
    end
    
    subgraph "Breakpoint Strategy"
        E[Base: 375px-768px]
        F[Small: ≤374px]
        G[Large: 481px-768px]
    end
    
    subgraph "Unsupported Devices"
        H[>768px - Desktop/Tablet]
        I[Shows Redirect Message]
    end
    
    A --> F
    B --> E
    C --> E
    D --> G
    
    H --> I
    
    style E fill:#50C878
    style F fill:#50C878
    style G fill:#50C878
    style I fill:#D4AF37
```

## File Size Optimization

```mermaid
graph TB
    subgraph "Before Mobile-Only"
        A1[styles.css: 1478 lines]
        A2[app.js: 571 lines]
        A3[index.html: 299 lines]
        A4[Total: ~65KB]
    end
    
    subgraph "After Mobile-Only"
        B1[styles.css: ~850 lines]
        B2[app.js: ~500 lines]
        B3[index.html: ~310 lines]
        B4[Total: ~48KB]
    end
    
    subgraph "Reduction"
        C1[-628 CSS lines -43%]
        C2[-71 JS lines -12%]
        C3[+11 HTML lines +4%]
        C4[-17KB total -26%]
    end
    
    A1 --> B1
    A2 --> B2
    A3 --> B3
    A4 --> B4
    
    B1 --> C1
    B2 --> C2
    B3 --> C3
    B4 --> C4
    
    style C1 fill:#50C878
    style C2 fill:#50C878
    style C4 fill:#50C878
```

## User Journey Map

```mermaid
journey
    title Mobile Wedding Card User Journey
    section Access
        Open Link: 5: User
        Check Device: 5: System
    section Authentication
        See PIN Modal: 4: User
        Enter PIN: 3: User
        Validate PIN: 5: System
    section Exploration
        View Cover Page: 5: User
        Read Greeting: 5: User
        See Couple Story: 5: User
        Check Events: 5: User
    section Action
        View RSVP Page: 5: User
        Click WhatsApp: 4: User
        Send RSVP: 5: User
    section Completion
        Receive Confirmation: 5: User
        Share with Family: 4: User
```

## Performance Optimization Flow

```mermaid
graph TD
    subgraph "Load Optimization"
        A[Initial Load]
        A --> B[Load HTML ~13KB]
        B --> C[Load CSS ~20KB]
        C --> D[Load JS ~15KB]
        D --> E[Total ~48KB]
    end
    
    subgraph "Runtime Optimization"
        F[Single Page Display]
        F --> G[No 3D Calculations]
        G --> H[Simple CSS Transitions]
        H --> I[Minimal Reflows]
    end
    
    subgraph "Interaction Optimization"
        J[Touch Events]
        J --> K[30px Swipe Threshold]
        K --> L[Instant Page Switch]
        L --> M[Smooth Animation]
    end
    
    E --> F
    I --> J
    
    style E fill:#50C878
    style I fill:#50C878
    style M fill:#50C878
```

## Responsive Breakpoint Strategy

```mermaid
graph LR
    subgraph "Mobile-First Approach"
        A[Base Styles]
        A --> B{Screen Width}
        
        B -->|320-374px| C[Small Mobile]
        B -->|375-480px| D[Standard Mobile]
        B -->|481-768px| E[Large Mobile/Phablet]
        B -->|>768px| F[Desktop Redirect]
        
        C --> G[Font: 14px]
        D --> H[Font: 16px]
        E --> I[Font: 17px]
        F --> J[Show Message]
    end
    
    style D fill:#50C878
    style F fill:#D4AF37
```

## Event Handling Architecture

```mermaid
graph TB
    subgraph "User Interactions"
        A[Touch Events]
        B[Button Clicks]
        C[Keyboard Input]
    end
    
    subgraph "Event Handlers"
        D[handleTouchStart]
        E[handleTouchEnd]
        F[handleSwipe]
        G[nextPage/prevPage]
        H[handleKeyPress]
    end
    
    subgraph "State Updates"
        I[Update AppState.currentPage]
        J[Call updatePageDisplay]
        K[Call showMobilePage]
    end
    
    subgraph "DOM Updates"
        L[Remove .active from all pages]
        M[Add .active to current page]
        N[Update page indicator]
        O[Update button states]
    end
    
    A --> D
    A --> E
    D --> F
    E --> F
    F --> G
    B --> G
    C --> H
    H --> G
    
    G --> I
    I --> J
    J --> K
    
    K --> L
    L --> M
    J --> N
    J --> O
    
    style K fill:#50C878
    style M fill:#50C878
```

## Security & Data Flow

```mermaid
graph TD
    subgraph "PIN Authentication"
        A[User Enters PIN]
        A --> B{PIN in GUEST_DATA?}
        B -->|Yes| C[Load Guest Data]
        B -->|No| D[Show Error]
        D --> A
    end
    
    subgraph "Guest Data"
        C --> E[headOfFamily]
        C --> F[personalizedMessage]
        C --> G[vipAccess]
    end
    
    subgraph "Content Personalization"
        E --> H[Update Greeting]
        F --> I[Update Message]
        G --> J{VIP Access?}
        J -->|Yes| K[Show VIP Badge]
        J -->|No| L[Hide VIP Badge]
    end
    
    subgraph "RSVP Generation"
        H --> M[Generate WhatsApp Link]
        H --> N[Generate Email Link]
    end
    
    style C fill:#50C878
    style K fill:#D4AF37
```

## Deployment Architecture

```mermaid
graph TB
    subgraph "Development"
        A[Local Development]
        A --> B[Test on Mobile Devices]
        B --> C[Code Review]
    end
    
    subgraph "Staging"
        C --> D[Deploy to Staging]
        D --> E[UAT Testing]
        E --> F[Performance Testing]
    end
    
    subgraph "Production"
        F --> G[Deploy to Production]
        G --> H[Monitor Analytics]
        H --> I[Track RSVP Rates]
    end
    
    subgraph "Monitoring"
        I --> J[Mobile Traffic]
        I --> K[Desktop Redirects]
        I --> L[Error Rates]
        I --> M[Load Times]
    end
    
    style G fill:#50C878
```

## Summary: Before vs After

### Before (Responsive Multi-Device)
- Complex 3D transforms for desktop
- Dual navigation modes (mobile/desktop)
- Multiple breakpoints (mobile, tablet, laptop, desktop)
- 1478 lines CSS, 571 lines JS
- ~65KB total size
- Broken desktop experience

### After (Mobile-Only)
- Simple card-based navigation
- Single navigation mode (mobile)
- Focused breakpoints (small, standard, large mobile)
- ~850 lines CSS, ~500 lines JS
- ~48KB total size (-26%)
- Perfect mobile experience + desktop redirect

---

**Architecture Designed**: 2026-08-01  
**Status**: Ready for Implementation  
**Complexity**: Medium  
**Impact**: High - Complete architectural shift
