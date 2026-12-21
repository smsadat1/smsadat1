tailwind.config = {
    theme: {
        extend: {
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                mono: ['Fira Code', 'monospace'],
            },
            colors: {
                page: '#1c1d21',
                surface: '#25272e',
                indigoAccent: '#7c8aff',
                indigoHover: '#6a78f0',
                mintBorder: '#4fd1a5',
                heading: '#eef0f8',
                body: '#9ea4bc',
                terminalBar: '#18191e',
                terminalBody: '#121317',
                terminalYellow: '#f0cf75',
                terminalCyan: '#56d4e8',
                terminalMuted: '#6f7690',
            },
            boxShadow: {
                card: '0 18px 40px -12px rgba(0, 0, 0, 0.45)',
                terminal: '0 22px 45px -15px rgba(0, 0, 0, 0.65)',
                btn: '0 4px 12px rgba(124, 138, 255, 0.25)',
            },
        },
    },
};