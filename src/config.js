export const CONFIG = {
  ORCHESTRATOR_URL: "https://20.87.0.67.sslip.io",
  RELEASE_URL: "https://github.com/Arcadia-os/arcadia/releases/tag/v1.0.0",
  ISO_URL: "https://github.com/Arcadia-os/arcadia/releases/download/v1.0.0/live-image-amd64.hybrid.iso",
  DEB_URL: "https://github.com/Arcadia-os/arcadia/releases/tag/v1.0.0",
  APPIMAGE_URL: "",
  ISO_SIZE: "1.81 GB",
  DEB_SIZE: "2.0 MB",
  ISO_SHA: "03b54b66bc5032056e059e8caa3a8b6373a2c69598b351a4434a54571e966faf",
  DEB_SHA: ""
};

export const QEMU = "qemu-system-x86_64 -m 4G -enable-kvm -cdrom live-image-amd64.hybrid.iso -device virtio-vga,xres=1280,yres=720 -device usb-ehci -device usb-tablet -netdev user,id=net0,hostfwd=tcp::8080-:8080 -device virtio-net-pci,netdev=net0";

export const CURL = `curl -s -X POST https://20.87.0.67.sslip.io/api/v1/jobs/submit \\
  -H "Content-Type: application/json" \\
  -d '{"job_id":"1042","workload_type":"microvm_compute","payload":{"rootfs_cid":"worker","task":"hello","vcpus":4,"memory_mib":2048}}'`;
