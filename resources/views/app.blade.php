<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title>WB Advisory Group | [Main Service] in [Location]</title>
    <meta name="description" content="WP Advisory Group provides [services] for [clients] in [location]. Contact us for a consultation.">
    <meta name="robots" content="index, follow">
    <link rel="canonical" href="{{ url()->current() }}">

    {{-- Link previews (Facebook, LinkedIn, Messenger) --}}
    <meta property="og:type" content="website">
    <meta property="og:site_name" content="WB Advisory Group">
    <meta property="og:title" content="WB Advisory Group">
    <meta property="og:description" content="[Same short description]">
    <meta property="og:url" content="{{ url()->current() }}">
    <meta property="og:image" content="{{ asset('storage/assets/wblogo.png') }}">
    <meta name="twitter:card" content="summary_large_image">

    {{-- Tells Google the organization's name and logo --}}
    <script type="application/ld+json">
    {
        "@@context": "https://schema.org",
        "@@type": "Organization",
        "name": "WB Advisory Group",
        "url": "{{ url('/') }}",
        "logo": "{{ asset('storage/assets/wblogo.png') }}"
    }
    </script>

    <link rel="icon" type="image/png" href="{{ asset('storage/assets/wblogo.png') }}">

    @viteReactRefresh
    @vite(['resources/css/app.css', 'resources/ts/main.tsx'])
</head>
<body>
    <div id="root"></div>
</body>
</html>