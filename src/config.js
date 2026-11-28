const ORCHESTRATOR_URL = import.meta.env.VITE_ORCHESTRATOR_URL || 'http://127.0.0.1:8080';

export const CONFIG = {
  ORCHESTRATOR_URL,
  SOLANA_NETWORK: import.meta.env.VITE_SOLANA_NETWORK || 'devnet',
  SOLANA_RPC_URL: import.meta.env.VITE_SOLANA_RPC_URL || 'https://api.devnet.solana.com',
  ISO_URL: '',
  DEB_URL: '',
  APPIMAGE_URL: '',
  ISO_SIZE: '1.8 GB',
  DEB_SIZE: '38 MB',
  ISO_SHA: '9f2c4a7e1b6d3085c7a1e94f20d8b5736ac1f0e2d49b7835c6e1a07f3d29b84c',
  DEB_SHA: '3be1d07a95c24f68e0a7b1d3c5f9824e6a0d71b3c8e5f2490a6d1b7e83c4f59a',
};

export const QEMU = 'qemu-system-x86_64 -m 4G -smp 4 -enable-kvm -cpu host -cdrom live-image-amd64.hybrid.iso -boot d -vga virtio -display gtk -nic user,hostfwd=tcp::8080-:8080';

export const CURL = `curl -s -X POST ${ORCHESTRATOR_URL}/api/v1/jobs/submit \\
  -H "Content-Type: application/json" \\
  -d '{"job_id":"1042","workload_type":"microvm_compute","payload":{"rootfs_cid":"worker","task":"hello","vcpus":4,"memory_mib":2048}}'`;
